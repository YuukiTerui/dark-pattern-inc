import { type ReactNode, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { formatTime, useLocale, useMessages } from '../i18n'
import { useGame } from './GameContext'

type Props = {
  // 実在しないよう、例示用に予約された .example ドメインを使う
  domain: `${string}.example`
  path: string
  title: string
  icon: string
  children: ReactNode
}

function ElapsedTime() {
  const { startedAt, finishedElapsedMs } = useGame()
  const [now, setNow] = useState(() => performance.now())

  useEffect(() => {
    if (finishedElapsedMs !== null) {
      return
    }
    const timer = setInterval(() => setNow(performance.now()), 100)
    return () => clearInterval(timer)
  }, [finishedElapsedMs])

  return (
    <span className="font-mono tabular-nums">
      {formatTime(finishedElapsedMs ?? Math.max(0, now - startedAt))}
    </span>
  )
}

function AddressBar({ domain, path }: Pick<Props, 'domain' | 'path'>) {
  const m = useMessages().frame

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
      <span aria-hidden>🔒</span>
      <span className="truncate">
        <span className="text-slate-900">{domain}</span>
        {path}
      </span>
      <span className="ml-auto shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-white">
        {m.fictional}
      </span>
    </div>
  )
}

// ステージの画面を「ゲーム内のブラウザ」として囲む。本物のサイトと誤解されないようにするため
export function GameFrame({ domain, path, title, icon, children }: Props) {
  const m = useMessages().frame
  const locale = useLocale()
  const { mission } = useGame()

  return (
    <div className="min-h-dvh bg-slate-900 md:pb-6">
      <div className="sticky top-0 z-20 bg-slate-900">
        <div className="bg-slate-950 text-slate-100">
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-3 py-1 text-sm">
            <span className="hidden shrink-0 font-black tracking-tight md:inline">
              Dark Pattern Inc.
            </span>
            <span className="line-clamp-2 min-w-0 flex-1 text-xs leading-snug md:line-clamp-1 md:text-sm">
              <span className="mr-2 text-xs font-bold tracking-widest text-amber-400">
                {m.mission}
              </span>
              {mission}
            </span>
            <span className="shrink-0">
              ⏱ <ElapsedTime />
            </span>
            <Link
              to={`/${locale}`}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded border border-slate-600 px-2 text-xs hover:bg-slate-800"
            >
              {m.quit}
            </Link>
          </div>
        </div>

        {/* スマホ: ブラウザの枠は描かず、アドレスバーだけを細く出す */}
        <div className="border-b border-slate-300 bg-white px-3 py-1.5 md:hidden">
          <AddressBar domain={domain} path={path} />
        </div>

        {/* デスクトップ: ブラウザのタブとツールバーを模した枠 */}
        <div className="hidden pt-4 md:block md:px-6" aria-hidden>
          <div className="mx-auto max-w-5xl">
            <div className="flex items-end gap-2 rounded-t-xl bg-slate-300 px-3 pt-2">
              <span className="flex gap-1.5 self-center pb-2">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-amber-400" />
                <span className="size-3 rounded-full bg-green-400" />
              </span>
              <span className="ml-3 flex max-w-64 min-w-0 items-center gap-2 rounded-t-lg bg-white px-3 py-1.5 text-xs text-slate-700">
                <span>{icon}</span>
                <span className="truncate">{title}</span>
                <span className="text-slate-400">×</span>
              </span>
            </div>
            <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-3 py-2 text-slate-400">
              <span>←</span>
              <span>→</span>
              <span>⟳</span>
              <AddressBar domain={domain} path={path} />
            </div>
          </div>
        </div>
      </div>

      <div className="md:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden md:rounded-b-xl md:shadow-2xl">
          {children}
        </div>
      </div>
    </div>
  )
}
