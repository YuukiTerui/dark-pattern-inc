import { type ReactNode, useEffect, useState } from 'react'
import { GameFrame } from '../../frame/GameFrame'
import { type Localized, useLocalized } from '../../i18n'

const messages: Localized<{ sale: string; extended: string; slogan: string }> = {
  ja: {
    sale: 'タイムセール終了まで',
    extended: 'タイムセールを延長しました!',
    slogan: 'ついで買いの、その先へ。',
  },
  en: {
    sale: 'Flash sale ends in',
    extended: 'Flash sale extended!',
    slogan: 'Beyond the impulse buy.',
  },
}

const SALE_SECONDS = 4 * 60 + 59
const EXTENDED_NOTICE_SECONDS = 3

// 偽の緊急性: 0 になるたびに延長され、リロードすると最初に戻る
function SaleCountdown() {
  const m = useLocalized(messages)
  const [{ secondsLeft, extendedNotice }, setSale] = useState({
    secondsLeft: SALE_SECONDS,
    extendedNotice: 0,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setSale(({ secondsLeft, extendedNotice }) =>
        secondsLeft <= 1
          ? { secondsLeft: SALE_SECONDS, extendedNotice: EXTENDED_NOTICE_SECONDS }
          : { secondsLeft: secondsLeft - 1, extendedNotice: Math.max(0, extendedNotice - 1) },
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div className="bg-red-600 px-4 py-1.5 text-center text-sm font-bold text-white">
      {extendedNotice > 0 ? (
        m.extended
      ) : (
        <>
          ⏰ {m.sale}{' '}
          <span className="font-mono tabular-nums">
            {minutes}:{seconds}
          </span>
        </>
      )}
    </div>
  )
}

type Props = {
  // ゲーム内ブラウザのアドレスバーとタブに表示するページ情報
  path: string
  title: string
  children: ReactNode
}

export function TrapMartShell({ path, title, children }: Props) {
  const m = useLocalized(messages)

  return (
    <GameFrame domain="trapmart.example" path={path} title={title} icon="🛒">
      <div className="min-h-[80dvh] bg-amber-50 text-stone-900">
        <SaleCountdown />
        <header className="bg-amber-400 px-4 py-3 shadow">
          <div className="mx-auto flex max-w-3xl items-baseline gap-3">
            <span className="text-2xl font-black italic tracking-tight text-red-700">TrapMart</span>
            <span className="text-xs font-semibold text-stone-800">{m.slogan}</span>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
      </div>
    </GameFrame>
  )
}
