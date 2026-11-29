import { createContext, type ReactNode, useContext } from 'react'
import { en } from './en'
import { ja } from './ja'

export const locales = ['ja', 'en'] as const

export type Locale = (typeof locales)[number]

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value)
}

// 言語ごとに文言を持つオブジェクト。ステージ固有の文言もこの形で持つ
export type Localized<T> = Record<Locale, T>

const messages: Localized<typeof ja> = { ja, en }

const LocaleContext = createContext<Locale>('ja')

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale(): Locale {
  return useContext(LocaleContext)
}

export function useMessages() {
  return messages[useLocale()]
}

export function useLocalized<T>(localized: Localized<T>): T {
  return localized[useLocale()]
}

// ゲーム内の金額は円で持つ。英語版はドル表記にし、100 円 = 1 ドルで換算する
export function formatMoney(locale: Locale, yen: number): string {
  if (locale === 'ja') {
    return `¥${yen.toLocaleString('ja-JP')}`
  }
  return (yen / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export function formatTime(ms: number): string {
  const totalSeconds = ms / 1000
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = (totalSeconds % 60).toFixed(1).padStart(4, '0')
  return `${minutes}:${seconds}`
}
