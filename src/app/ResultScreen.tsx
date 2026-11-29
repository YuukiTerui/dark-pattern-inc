import type { ReactNode } from 'react'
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

const rankColors = {
  S: 'text-amber-500',
  A: 'text-emerald-600',
  B: 'text-sky-600',
  C: 'text-orange-600',
  D: 'text-red-600',
} as const

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </section>
  )
}

function PatternExplanations({ ids }: { ids: PatternId[] }) {
  const m = useMessages()

  return (
    <dl className="space-y-2">
      {ids.map((id) => (
        <div key={id}>
          <dt className="inline-block rounded bg-slate-800 px-2 py-0.5 text-xs font-bold text-white">
            {m.patterns[id].name}
          </dt>
          <dd className="mt-1 text-sm text-slate-600">{m.patterns[id].explanation}</dd>
        </div>
      ))}
    </dl>
  )
}

function TrapCard({ stage, trap }: { stage: StageModule; trap: DamageTrap | FlavorTrap }) {
  const copy = useLocalized(stage.copy).traps[trap.id]

  return (
    <li className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
      <p className="font-bold">{copy.label}</p>
      <p className="text-sm">{copy.reveal}</p>
      <PatternExplanations ids={patternsOf(stage.definition, trap)} />
    </li>
  )
}

export function ResultScreen({ stage, result, onRetry }: Props) {
  const m = useMessages()
  const locale = useLocale()
  const copy = useLocalized(stage.copy)
  const money = (yen: number) => formatMoney(locale, yen)

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <main className="mx-auto max-w-2xl space-y-8 px-4 py-8">
        <header className="space-y-4 text-center">
          <p className="text-sm font-bold text-slate-500">
            {copy.serviceName} — {copy.title}
          </p>
          <h1 className="text-2xl font-black">
            {result.outcome === 'achieved' ? m.result.achieved : m.result.pseudo}
          </h1>
          <p className={`text-8xl font-black ${rankColors[result.rank]}`}>{result.rank}</p>
          <p className="text-sm text-slate-500">{m.ranks[result.rank]}</p>
          <p>
            {m.result.time}{' '}
            <span className="font-mono text-xl font-bold">{formatTime(result.elapsedMs)}</span>
          </p>
          <p className="text-xs text-slate-500">
            {m.result.target(formatTime(stage.definition.targetTimeMs))}
          </p>
          <p className="rounded-lg bg-white p-4 text-sm italic shadow-sm">
            {copy.resultLines[result.rank]}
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
                {result.triggered.map((trap) => {
                  const trapCopy = copy.traps[trap.id]
                  const amount = trapCopy.amount
                    ? trapCopy.amount(money(trap.yen))
                    : money(trap.yen)
                  return (
                    <li key={trap.id} className="flex justify-between gap-4">
                      <span>
                        {trapCopy.label}
                        <span className="ml-2 text-xs text-slate-400">
                          [{m.damageKinds[trap.damage]}]
                        </span>
                      </span>
                      <span className="shrink-0">{amount}</span>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-4 flex justify-between border-t border-slate-300 pt-3 font-bold">
                <span>{m.result.receiptTotal}</span>
                <span>{money(result.totalYen)}</span>
              </p>
            </>
          )}
        </section>

        {result.triggered.length > 0 && (
          <Section title={m.result.triggeredTitle}>
            <ul className="space-y-3">
              {result.triggered.map((trap) => (
                <TrapCard key={trap.id} stage={stage} trap={trap} />
              ))}
            </ul>
          </Section>
        )}

        {result.avoided.length > 0 && (
          <Section title={m.result.avoidedTitle}>
            <ul className="space-y-3">
              {result.avoided.map((trap) => (
                <TrapCard key={trap.id} stage={stage} trap={trap} />
              ))}
            </ul>
          </Section>
        )}

        {result.flavor.length > 0 && (
          <Section title={m.result.flavorTitle}>
            <ul className="space-y-3">
              {result.flavor.map((trap) => (
                <TrapCard key={trap.id} stage={stage} trap={trap} />
              ))}
            </ul>
          </Section>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className="flex-1 rounded-full bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-700"
          >
            {m.result.retry}
          </button>
          <Link
            to={`/${locale}`}
            className="flex-1 rounded-full border-2 border-slate-900 px-6 py-3 text-center font-bold hover:bg-white"
          >
            {m.result.home}
          </Link>
        </div>
      </main>
    </div>
  )
}
