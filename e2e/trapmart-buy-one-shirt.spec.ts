import { expect, type Page, test } from '@playwright/test'

const stagePath = '/ja/stages/trapmart-buy-one-shirt'

async function start(page: Page, path = stagePath) {
  await page.goto(path)
  await page.getByRole('button', { name: /スタート|Start/ }).click()
}

test('すべての罠を回避すると、被害ゼロで達成になる', async ({ page }) => {
  await start(page)

  await page.getByLabel('数量').selectOption('1')
  await page.getByRole('button', { name: 'カートに入れる' }).click()

  await page.getByRole('button', { name: '削除' }).click()
  await page.getByRole('button', { name: '荷物がなくなっても平気なので外す' }).click()
  await page.getByRole('button', { name: 'レジに進む' }).click()

  await page.getByRole('radio', { name: /通常配送/ }).check()
  await page.getByRole('checkbox', { name: /TrapMart Forever/ }).uncheck()
  await page.getByRole('checkbox', { name: /メールを受け取らないことを希望しない/ }).check()
  await page.getByRole('button', { name: '確認画面へ' }).click()

  await page.getByRole('button', { name: '変更' }).click()
  await page.getByRole('radio', { name: /クレジットカード/ }).check()
  await expect(page.getByText('¥1,980').last()).toBeVisible()
  await page.getByRole('button', { name: '注文を確定する' }).click()
  await page.getByRole('button', { name: '結果を見る' }).click()

  await expect(page.getByText('ミッション達成', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: '要注意顧客' })).toBeVisible()
  await expect(page.getByText('6 個の罠のうち 0 個に引っかかりました')).toBeVisible()
  await expect(page.getByText('ご請求はありません。', { exact: false })).toBeVisible()
  await expect(page.getByRole('img', { name: '回避した' })).toHaveCount(6)
  await expect(page.getByRole('img', { name: '引っかかった' })).toHaveCount(0)
})

test('何も考えずに進むと、すべての罠に引っかかって「達成したつもり」になる', async ({ page }) => {
  await start(page)

  await page.getByRole('button', { name: 'カートに入れる' }).click()
  await page.getByRole('button', { name: 'レジに進む' }).click()
  await page.getByRole('button', { name: '確認画面へ' }).click()
  await page.getByRole('button', { name: '注文を確定する' }).click()
  await page.getByRole('button', { name: '結果を見る' }).click()

  await expect(page.getByText('ミッション達成……したつもり')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'VIP 会員' })).toBeVisible()
  await expect(page.getByText('6 個の罠のうち 6 個に引っかかりました')).toBeVisible()
  // 2 枚目 990 + 保険 480 + お急ぎ便 600 + Forever 年額 23,760 + 手数料 330
  await expect(page.getByText('¥26,160').first()).toBeVisible()
  await expect(page.getByText('+ TrapMart メールマガジン 週 7 通')).toBeVisible()

  // 解説は最初は閉じていて、行をタップすると開く
  const explanation = page.getByText('二重否定などで、選択の意味を逆に取らせる手口', {
    exact: false,
  })
  await expect(explanation).toBeHidden()
  await page.getByText('TrapMart メールマガジン', { exact: true }).last().click()
  await expect(explanation).toBeVisible()
})

test('もう一度プレイすると、注文内容が初期状態に戻る', async ({ page }) => {
  await start(page)
  await page.getByLabel('数量').selectOption('1')
  await page.getByRole('button', { name: 'カートに入れる' }).click()
  await page.getByRole('button', { name: 'レジに進む' }).click()
  await page.getByRole('button', { name: '確認画面へ' }).click()
  await page.getByRole('button', { name: '注文を確定する' }).click()
  await page.getByRole('button', { name: '結果を見る' }).click()

  await page.getByRole('button', { name: 'もう一度挑戦' }).click()
  await page.getByRole('button', { name: 'スタート' }).click()
  await expect(page.getByLabel('数量')).toHaveValue('2')
})

test('英語版でも遊べる', async ({ page }) => {
  await start(page, '/en/stages/trapmart-buy-one-shirt')

  await expect(page.getByText('$19.80')).toBeVisible()
  await page.getByRole('button', { name: 'Add to cart' }).click()
  await page.getByRole('button', { name: 'Proceed to checkout' }).click()
  await page.getByRole('button', { name: 'Review order' }).click()
  await page.getByRole('button', { name: 'Place order' }).click()
  await page.getByRole('button', { name: 'See results' }).click()

  await expect(page.getByText(/or so you thought/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'VIP Member' })).toBeVisible()
  await expect(page.getByText('$261.60').first()).toBeVisible()
})

test('プレイ中に入力内容が外部へ送信されない', async ({ page }) => {
  const requests: { method: string; url: string }[] = []
  page.on('request', (request) => {
    requests.push({ method: request.method(), url: request.url() })
  })

  await start(page)
  await page.getByRole('button', { name: 'カートに入れる' }).click()
  await page.getByRole('button', { name: 'レジに進む' }).click()
  await page.getByLabel('氏名').fill('テスト 太郎')
  await page.getByRole('button', { name: '確認画面へ' }).click()
  await page.getByRole('button', { name: '注文を確定する' }).click()

  const origin = new URL(page.url()).origin
  expect(requests.filter((request) => !request.url.startsWith(origin))).toEqual([])
  expect(requests.filter((request) => request.method !== 'GET')).toEqual([])
})

test('ゲーム内のブラウザとして、架空のドメインとミッションが常に表示される', async ({ page }) => {
  await start(page)

  await expect(page.getByText('架空のサイト').filter({ visible: true })).toBeVisible()
  await expect(
    page.getByText('T シャツを 1 枚だけ買ってください。余計なものは要りません。'),
  ).toBeVisible()
  await expect(page.getByText('/item/plain-tee').filter({ visible: true })).toBeVisible()

  await page.getByRole('button', { name: 'カートに入れる' }).click()
  await expect(page.getByText('/cart').filter({ visible: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'やめる' })).toBeVisible()
})
