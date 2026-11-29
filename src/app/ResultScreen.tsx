import { Link } from 'react-router'
import { patternsOf } from '../engine/scoring'
import type { DamageTrap, FlavorTrap, StageResult } from '../engine/types'
import { formatMoney, formatTime, useLocale, useLocalized, useMessages } from '../i18n'
import type { PatternId } from '../patterns'
import type { StageModule } from '../stages/types'

type Props = {
  stage: StageModule
  result: StageResult
  onRetry: () => void
}

function PatternChips({ ids }: { ids: PatternId[] }) {
  const m = useMessages()

  return (
    <span className="flex flex-wrap gap-1">
      {ids.map((id) => (
        <span key={id} className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] text-slate-700">
          {m.patterns[id].name}
        </span>
      ))}
    </span>
  )
}

function PatternExplanations({ ids }: { ids: PatternId[] }) {
  const m = useMessages()

  return (
    <dl className="space-y-2">
      {ids.map((id) => (
        <div key={id}>
          <dt className="text-xs font-bold">{m.patterns[id].name}</dt>
          <dd className="text-sm text-slate-600">{m.patterns[id].explanation}</dd>
        </div>
      ))}
    </dl>
  )
}

// 答え合わせの 1 行。タップしたときだけ種明かしと解説を見せる
function AnswerRow({
  stage,
  trap,
  hit,
}: {
  stage: StageModule
  trap: DamageTrap | FlavorTrap
  hit: boolean
}) {
  const m = useMessages().result
  const copy = useLocalized(stage.copy).traps[trap.id]
  const patterns = patternsOf(stage.definition, trap)

  return (
    <li>
      <details className="group rounded-lg bg-white shadow-sm">
        <summary className="flex cursor-pointer list-none items-start gap-3 p-3">
          <span
            role="img"
            aria-label={hit ? m.hit : m.avoided}
            className={`mt-0.5 shrink-0 font-black ${hit ? 'text-red-600' : 'text-emerald-600'}`}
          >
            {hit ? '✗' : '✓'}
          </span>
          <span className="min-w-0 flex-1 space-y-1">
            <span className="block text-sm font-bold">{copy.label}</span>
            <PatternChips ids={patterns} />
          </span>
          <span className="shrink-0 text-slate-400 transition group-open:rotate-90">▸</span>
        </summary>
        <div className="space-y-3 border-t border-slate-100 p-3 pl-9">
          <p className="text-sm">{copy.reveal}</p>
          <PatternExplanations ids={patterns} />
        </div>
      </details>
    </li>
  )
}

function FlavorRow({ stage, traps }: { stage: StageModule; traps: FlavorTrap[] }) {
  const m = useMessages().result
  const copy = useLocalized(stage.copy)

  return (
    <li>
      <details className="group rounded-lg bg-white shadow-sm">
        <summary className="flex cursor-pointer list-none items-start gap-3 p-3">
          <span aria-hidden className="mt-0.5 shrink-0">
            ⏰
          </span>
          <span className="min-w-0 flex-1 space-y-1">
            <span className="block text-sm font-bold">{m.flavor}</span>
            <span className="block text-xs text-slate-500">
              {traps.map((trap) => copy.traps[trap.id].label).join(' / ')}
            </span>
          </span>
          <span className="shrink-0 text-slate-400 transition group-open:rotate-90">▸</span>
        </summary>
        <div className="space-y-4 border-t border-slate-100 p-3 pl-9">
          {traps.map((trap) => (
            <div key={trap.id} className="space-y-2">
              <p className="text-sm">{copy.traps[trap.id].reveal}</p>
              <PatternExplanations ids={patternsOf(stage.definition, trap)} />
            </div>
          ))}
        </div>
      </details>
    </li>
  )
}

export function ResultScreen({ stage, result, onRetry }: Props) {
  const m = useMessages()
  const locale = useLocale()
  const copy = useLocalized(stage.copy)
  const money = (yen: number) => formatMoney(locale, yen)
  const rank = m.ranks[result.rank]

  const amountOf = (trap: DamageTrap) => {
    const amount = copy.traps[trap.id].amount
    return amount ? amount(money(trap.yen)) : money(trap.yen)
  }
  // お金以外の被害(メルマガなど)は、金額の下に添える
  const otherLosses = result.triggered
    .filter((trap) => trap.damage !== 'money')
    .map((trap) => `${copy.traps[trap.id].label} ${amountOf(trap)}`)
  const lostSummary =
    result.triggered.length === 0
      ? m.result.lostNothing
      : [...(result.totalYen > 0 ? [money(result.totalYen)] : []), ...otherLosses].join(' + ')
  // 一番大きく見せる被害。お金の被害がなければ、お金以外の最初の被害を見せる
  const [headlineLoss, ...extraLosses] =
    result.triggered.length === 0
      ? [m.result.lostNothing]
      : result.totalYen > 0
        ? [money(result.totalYen), ...otherLosses]
        : otherLosses
  const damageTrapCount = result.triggered.length + result.avoided.length

  const shareUrl = `https://x.com/intent/post?${new URLSearchParams({
    text: m.result.shareText(copy.serviceName, rank.title, lostSummary),
    url: `${window.location.origin}/${locale}/stages/${stage.definition.id}`,
  })}`

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <main className="mx-auto max-w-xl space-y-8 px-4 py-8">
        <header className="space-y-5 text-center">
          <p className="text-xs font-bold text-slate-500">
            {result.outcome === 'achieved' ? m.result.achieved : m.result.pseudo}
          </p>
          <div>
            <p className="text-sm">{m.result.certifiedBefore(copy.serviceName)}</p>
            <h1 className="my-1 text-4xl font-black">
              <span aria-hidden>{rank.icon} </span>
              {rank.title}
            </h1>
            {m.result.certifiedAfter && <p className="text-sm">{m.result.certifiedAfter}</p>}
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-xs font-bold text-slate-500">{m.result.lost}</p>
            <p
              className={`mt-1 text-4xl font-black ${result.triggered.length > 0 ? 'text-red-600' : 'text-emerald-600'}`}
            >
              {headlineLoss}
            </p>
            {extraLosses.map((loss) => (
              <p key={loss} className="mt-1 text-sm font-bold text-red-600">
                + {loss}
              </p>
            ))}
            <p className="mt-3 text-sm">
              {m.result.hits(result.triggered.length, damageTrapCount)}
            </p>
          </div>
          <p className="text-sm italic text-slate-600">{copy.resultLines[result.rank]}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onRetry}
              className="flex-1 rounded-full bg-slate-900 px-4 py-3 font-bold text-white hover:bg-slate-700"
            >
              {m.result.retry}
            </button>
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full border-2 border-slate-900 px-4 py-3 text-center font-bold hover:bg-white"
            >
              {m.result.share}
            </a>
          </div>
          <p className="text-xs text-slate-500">
            {m.result.time(formatTime(result.elapsedMs), formatTime(stage.definition.targetTimeMs))}
          </p>
        </header>

        <section className="rounded-lg border-2 border-dashed border-slate-400 bg-white p-5 font-mono text-sm">
          <h2 className="text-center text-base font-bold tracking-widest">
            {m.result.receiptTitle}
          </h2>
          {result.triggered.length === 0 ? (
            <p className="mt-4 text-center">{m.result.noCharge}</p>
          ) : (
            <>
              <ul className="mt-4 space-y-2">
                {result.triggered.map((trap) => (
                  <li key={trap.id} className="flex justify-between gap-4">
                    <span>{copy.traps[trap.id].label}</span>
                    <span className="shrink-0">{amountOf(trap)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between border-t border-slate-300 pt-3 font-bold">
                <span>{m.result.receiptTotal}</span>
                <span>{money(result.totalYen)}</span>
              </p>
            </>
          )}
        </section>

        <section className="space-y-3">
          <div>
            <h2 className="text-lg font-bold">{m.result.answersTitle}</h2>
            <p className="text-xs text-slate-500">{m.result.answersHint}</p>
          </div>
          <ul className="space-y-2">
            {result.triggered.map((trap) => (
              <AnswerRow key={trap.id} stage={stage} trap={trap} hit />
            ))}
            {result.avoided.map((trap) => (
              <AnswerRow key={trap.id} stage={stage} trap={trap} hit={false} />
            ))}
            {result.flavor.length > 0 && <FlavorRow stage={stage} traps={result.flavor} />}
          </ul>
        </section>

        <p className="text-center">
          <Link to={`/${locale}`} className="text-sm text-slate-500 underline">
            {m.result.home}
          </Link>
        </p>
      </main>
    </div>
  )
}
