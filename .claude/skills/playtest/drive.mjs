#!/usr/bin/env node
// AI プレイテスター用のドライバー。
//
// アプリは状態をメモリにしか持たないため、操作の一覧(JSON)を毎回最初から順に再生し、
// 操作ごとにスクリーンショット、アクセシビリティツリー、画面内の文字とボタンの情報を保存する。
// エージェントは結果を見て次の 1 手を決め、操作の一覧を 1 つ伸ばして再実行する。
//
// 使い方:
//   node .claude/skills/playtest/drive.mjs --actions <actions.json> --out <dir> \
//     [--push '<次の 1 手の JSON>'] [--stage trapmart-buy-one-shirt] [--locale ja|en] [--viewport mobile|desktop] \
//     [--base-url http://localhost:4175] [--snap last|all] [--full]
//
// 操作の書き方は SKILL.md の「ドライバー」を参照。
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { parseArgs, stripVTControlCharacters } from 'node:util'
import { chromium, devices } from '@playwright/test'

const VIEWPORTS = {
  // e2e テストと同じ端末設定にそろえる
  mobile: devices['Pixel 7'],
  desktop: devices['Desktop Chrome'],
}

const LOCALES = { ja: 'ja-JP', en: 'en-US' }

const USAGE = `使い方: node .claude/skills/playtest/drive.mjs --actions <actions.json> --out <dir>
  --push      次の 1 手(JSON)を一覧の末尾に足して再生する。成功したときだけ一覧のファイルに保存する
  --stage     ステージ ID(既定: trapmart-buy-one-shirt)
  --locale    ja | en(既定: ja)
  --viewport  mobile | desktop(既定: mobile)
  --base-url  プレビューサーバーの URL(既定: http://localhost:4175)
  --snap      last | all。記録を保存するステップ(既定: last)
  --full      ページ全体のスクリーンショットも保存する
  --timeout   1 操作のタイムアウト(ミリ秒、既定: 3000)`

function fail(message) {
  console.error(`${message}\n\n${USAGE}`)
  process.exit(1)
}

function parseOptions() {
  const { values } = parseArgs({
    options: {
      actions: { type: 'string' },
      push: { type: 'string' },
      out: { type: 'string' },
      stage: { type: 'string', default: 'trapmart-buy-one-shirt' },
      locale: { type: 'string', default: 'ja' },
      viewport: { type: 'string', default: 'mobile' },
      'base-url': { type: 'string', default: 'http://localhost:4175' },
      snap: { type: 'string', default: 'last' },
      full: { type: 'boolean', default: false },
      timeout: { type: 'string', default: '3000' },
      help: { type: 'boolean', default: false },
    },
  })
  if (values.help) {
    console.log(USAGE)
    process.exit(0)
  }
  if (!values.out) {
    fail('--out を指定してください')
  }
  if (values.push && !values.actions) {
    fail('--push には --actions(保存先)も指定してください')
  }
  if (!(values.locale in LOCALES)) {
    fail(`--locale は ja か en です: ${values.locale}`)
  }
  if (!(values.viewport in VIEWPORTS)) {
    fail(`--viewport は mobile か desktop です: ${values.viewport}`)
  }
  if (values.snap !== 'last' && values.snap !== 'all') {
    fail(`--snap は last か all です: ${values.snap}`)
  }
  return { ...values, timeout: Number(values.timeout) }
}

async function loadActions(file) {
  if (!file) {
    return []
  }
  let source
  try {
    source = await readFile(file, 'utf8')
  } catch (error) {
    // まだ一覧がなければ、空の一覧から始める
    if (error?.code === 'ENOENT') {
      return []
    }
    throw error
  }
  const parsed = JSON.parse(source)
  if (!Array.isArray(parsed)) {
    fail('操作の一覧は JSON の配列で書いてください')
  }
  return parsed
}

// "/正規表現/フラグ" の形の文字列は RegExp として扱う
function toMatcher(value) {
  if (typeof value !== 'string') {
    return value
  }
  const match = /^\/(.+)\/([dgimsuy]*)$/.exec(value)
  return match ? new RegExp(match[1], match[2]) : value
}

function locate(page, action) {
  const exact = action.exact ?? false
  let locator
  if (action.role) {
    const options = action.name === undefined ? {} : { name: toMatcher(action.name), exact }
    locator = page.getByRole(action.role, options)
  } else if (action.label) {
    locator = page.getByLabel(toMatcher(action.label), { exact })
  } else if (action.text) {
    locator = page.getByText(toMatcher(action.text), { exact })
  } else if (action.placeholder) {
    locator = page.getByPlaceholder(toMatcher(action.placeholder), { exact })
  } else {
    throw new Error('対象を role(+ name)、label、text、placeholder のいずれかで指定してください')
  }
  // スマホとデスクトップで出し分けている要素があるため、見えているものだけを対象にする
  locator = locator.filter({ visible: true })
  return action.nth === undefined ? locator : locator.nth(action.nth)
}

async function perform(page, action, { isMobile, timeout }) {
  const options = { timeout }
  switch (action.do) {
    case 'observe':
      return
    case 'click':
      if (action.x !== undefined && action.y !== undefined) {
        // 画面上の座標(CSS ピクセル。スクリーンショットと同じ座標系)を押す
        if (isMobile) {
          await page.touchscreen.tap(action.x, action.y)
        } else {
          await page.mouse.click(action.x, action.y)
        }
        return
      }
      if (isMobile) {
        await locate(page, action).tap(options)
      } else {
        await locate(page, action).click(options)
      }
      return
    case 'check':
      await locate(page, action).check(options)
      return
    case 'uncheck':
      await locate(page, action).uncheck(options)
      return
    case 'select': {
      const option = action.option === undefined ? action.value : { label: action.option }
      await locate(page, action).selectOption(option, options)
      return
    }
    case 'fill':
      await locate(page, action).fill(String(action.value ?? ''), options)
      return
    case 'press':
      await page.keyboard.press(action.key)
      return
    case 'scroll':
      if (action.role || action.label || action.text || action.placeholder) {
        await locate(page, action).scrollIntoViewIfNeeded(options)
      } else if (action.to === 'top' || action.to === 'bottom') {
        await page.evaluate((to) => {
          window.scrollTo(0, to === 'top' ? 0 : document.documentElement.scrollHeight)
        }, action.to)
      } else {
        // 既定は 1 画面の 8 割ぶん下へ。負の値で上へ
        await page.evaluate((y) => {
          window.scrollBy(0, y ?? Math.round(window.innerHeight * 0.8))
        }, action.y)
      }
      return
    case 'wait':
      await page.waitForTimeout(action.ms ?? 1000)
      return
    case 'back':
      await page.goBack(options)
      return
    default:
      throw new Error(`未知の操作です: ${JSON.stringify(action.do)}`)
  }
}

// ブラウザ内で実行し、画面内に見えている文字と、押せる要素の大きさを集める
function collectView() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const inView = (r) =>
    r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < vh && r.left < vw
  // 閉じた <details> の中身や、非表示の要素を除く
  const shown = (element) =>
    element.checkVisibility({
      contentVisibilityAuto: true,
      opacityProperty: true,
      visibilityProperty: true,
    })
  const box = (r) => ({
    x: Math.round(r.left),
    y: Math.round(r.top),
    w: Math.round(r.width),
    h: Math.round(r.height),
  })

  const texts = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.replace(/\s+/g, ' ').trim()
    const element = node.parentElement
    if (!text || !element || element.closest('option, script, style')) {
      continue
    }
    const range = document.createRange()
    range.selectNodeContents(node)
    const rect = range.getBoundingClientRect()
    if (!inView(rect) || !shown(element)) {
      continue
    }
    const style = getComputedStyle(element)
    texts.push({
      y: Math.round(rect.top),
      size: Number.parseFloat(style.fontSize),
      color: style.color,
      text,
    })
  }

  const selector =
    'a[href], button, input, select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"]'
  const controls = []
  for (const element of document.querySelectorAll(selector)) {
    const rect = element.getBoundingClientRect()
    if (!inView(rect) || !shown(element)) {
      continue
    }
    // ラベルで囲まれたチェックボックスなどはラベルごと押せるので、押せる範囲はラベルの大きさで測る
    const label = element.labels?.[0]
    const target = label?.contains(element) ? label.getBoundingClientRect() : rect
    const style = getComputedStyle(element)
    const name = (
      element.getAttribute('aria-label') ||
      label?.textContent ||
      element.textContent ||
      element.value ||
      ''
    )
      .replace(/\s+/g, ' ')
      .trim()
    controls.push({
      tag: element.tagName.toLowerCase(),
      type: element.getAttribute('type') ?? undefined,
      name: name.slice(0, 80),
      checked:
        'checked' in element && /checkbox|radio/.test(element.type) ? element.checked : undefined,
      value: element.tagName === 'SELECT' ? element.value : undefined,
      target: box(target),
      fontSize: Number.parseFloat(style.fontSize),
      color: style.color,
      smallTarget: target.width < 44 || target.height < 44,
    })
  }

  return {
    url: location.pathname,
    viewport: { width: vw, height: vh },
    scrollY: Math.round(window.scrollY),
    pageHeight: document.documentElement.scrollHeight,
    // 非表示の要素(スマホとデスクトップの出し分け)を数えないよう、描画後の文字を使う
    // biome-ignore lint/performance/useDomNodeTextContent: 画面に描画された文字数を数えたいため
    totalChars: document.body.innerText.replace(/\s+/g, '').length,
    visibleChars: texts.reduce((sum, t) => sum + t.text.replace(/\s+/g, '').length, 0),
    texts,
    controls,
  }
}

function formatTexts(view) {
  const lines = view.texts.map((t) => `y=${t.y} ${t.size}px ${t.color} | ${t.text}`)
  return `${view.url} scrollY=${view.scrollY} / pageHeight=${view.pageHeight}\n${lines.join('\n')}\n`
}

async function snapshot(page, outDir, index, full) {
  const prefix = path.join(outDir, `step-${String(index).padStart(2, '0')}`)
  // scale: 'css' にして、スクリーンショットの座標を click の x / y にそのまま使えるようにする
  await page.screenshot({ path: `${prefix}.png`, scale: 'css' })
  if (full) {
    await page.screenshot({ path: `${prefix}.full.png`, scale: 'css', fullPage: true })
  }
  await writeFile(`${prefix}.aria.yml`, await page.locator('body').ariaSnapshot())
  const view = await page.evaluate(collectView)
  await writeFile(`${prefix}.view.json`, `${JSON.stringify(view, null, 2)}\n`)
  await writeFile(`${prefix}.visible.txt`, formatTexts(view))
  return { prefix, view }
}

function describeAction(action) {
  let target = action.label ?? action.text ?? action.placeholder ?? ''
  if (action.role) {
    target = `${action.role} "${action.name ?? ''}"`
  } else if (action.x !== undefined && action.y !== undefined) {
    target = `(${action.x}, ${action.y})`
  }
  return [action.do, target, action.value ?? action.option ?? '', action.note ?? '']
    .filter((part) => part !== '')
    .join(' / ')
}

async function main() {
  const options = parseOptions()
  const actions = await loadActions(options.actions)
  if (options.push) {
    actions.push(JSON.parse(options.push))
  }
  const outDir = path.resolve(options.out)
  await mkdir(outDir, { recursive: true })

  const device = VIEWPORTS[options.viewport]
  const browser = await chromium.launch()
  const context = await browser.newContext({ ...device, locale: LOCALES[options.locale] })
  const page = await context.newPage()
  const baseUrl = new URL(options['base-url'])

  // 倫理ルールの確認: 外部へのリクエストと GET 以外のリクエストを記録する
  const violations = []
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.origin !== baseUrl.origin || request.method() !== 'GET') {
      violations.push({ method: request.method(), url: request.url() })
    }
  })
  const consoleErrors = []
  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text())
    }
  })
  page.on('pageerror', (error) => consoleErrors.push(String(error)))

  const steps = []
  let failed = null
  let last = null
  try {
    await page.goto(new URL(`/${options.locale}/stages/${options.stage}`, baseUrl).href)
    await page.waitForLoadState('networkidle')
    const record = async (index, ok) => {
      if (options.snap === 'all' || index === actions.length || !ok) {
        last = await snapshot(page, outDir, index, options.full)
      }
    }
    steps.push({ index: 0, action: 'open', ok: true })
    await record(0, true)

    for (const [i, action] of actions.entries()) {
      const index = i + 1
      try {
        await perform(page, action, {
          isMobile: Boolean(device.isMobile),
          timeout: options.timeout,
        })
        await page.waitForTimeout(action.settle ?? 400)
        steps.push({ index, action: describeAction(action), ok: true })
        await record(index, true)
      } catch (error) {
        const message = stripVTControlCharacters(String(error?.message ?? error))
          .split('\n')
          .slice(0, 12)
          .join('\n')
        failed = { index, action: describeAction(action), error: message }
        steps.push({ index, action: describeAction(action), ok: false, error: message })
        await record(index, false)
        break
      }
    }
  } finally {
    const run = {
      config: {
        stage: options.stage,
        locale: options.locale,
        viewport: options.viewport,
        baseUrl: baseUrl.href,
      },
      steps,
      violations,
      consoleErrors,
    }
    await writeFile(path.join(outDir, 'run.json'), `${JSON.stringify(run, null, 2)}\n`)
    await browser.close()
  }

  // エージェントが次の 1 手を決めるための要約を出す(本文は visible.txt と png を見る)
  for (const step of steps) {
    console.log(`${step.ok ? 'ok ' : 'NG '} #${step.index} ${step.action}`)
  }
  if (last) {
    const { prefix, view } = last
    console.log(`\n画面: ${prefix}.png`)
    console.log(`文字: ${prefix}.visible.txt / ツリー: ${prefix}.aria.yml`)
    console.log(
      `URL ${view.url} / スクロール ${view.scrollY} / ページの高さ ${view.pageHeight} / ` +
        `画面の高さ ${view.viewport.height} / 画面内の文字数 ${view.visibleChars}`,
    )
    console.log('画面内の操作できる要素:')
    for (const c of view.controls) {
      const state = c.checked === undefined ? (c.value ?? '') : c.checked ? '[x]' : '[ ]'
      const size = `${c.target.w}x${c.target.h}${c.smallTarget ? ' 小' : ''}`
      console.log(`  - ${c.tag}${c.type ? `(${c.type})` : ''} ${state} "${c.name}" ${size}`)
    }
  }
  if (violations.length > 0) {
    console.log(
      `\n警告: 外部または GET 以外のリクエストが ${violations.length} 件あります(run.json)`,
    )
  }
  if (consoleErrors.length > 0) {
    console.log(`\n警告: コンソールエラーが ${consoleErrors.length} 件あります(run.json)`)
  }
  if (options.push && !failed) {
    await writeFile(options.actions, `${JSON.stringify(actions, null, 2)}\n`)
  }
  if (failed) {
    if (options.push) {
      console.error('\n--push した操作は一覧に保存していません')
    }
    console.error(`\n#${failed.index} の操作に失敗しました: ${failed.action}\n${failed.error}`)
    console.error('この操作を一覧から外すか、対象の指定を直して再実行してください')
    process.exit(2)
  }
}

await main()
