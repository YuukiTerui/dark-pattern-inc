import type { Decorator } from '@storybook/react-vite'
import { type ReactNode, useEffect, useState } from 'react'
import { MemoryRouter } from 'react-router'
import { GameProvider } from '../src/frame/GameContext'
import { isLocale, type Locale, LocaleProvider, useLocalized } from '../src/i18n'
import type { StageModule } from '../src/stages/types'

// ツールバーで選んだロケール。不正な値なら日本語にする
export function localeOf(globals: Record<string, unknown>): Locale {
  const locale = typeof globals.locale === 'string' ? globals.locale : undefined
  return isLocale(locale) ? locale : 'ja'
}

function DocumentLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  return null
}

export const withLocale: Decorator = (Story, { globals }) => {
  const locale = localeOf(globals)

  return (
    <LocaleProvider locale={locale}>
      <DocumentLang locale={locale} />
      <Story />
    </LocaleProvider>
  )
}

// Link などを使うコンポーネント用。アプリと同じく /:locale 配下にいることにする
export const withRouter: Decorator = (Story, { globals }) => {
  const locale = localeOf(globals)

  return (
    <MemoryRouter key={locale} initialEntries={[`/${locale}`]}>
      <Story />
    </MemoryRouter>
  )
}

function GameStory({ stage, children }: { stage: StageModule; children: ReactNode }) {
  const copy = useLocalized(stage.copy)
  // 経過時間が少し進んだ状態から始める
  const [startedAt] = useState(() => performance.now() - 12_300)

  return (
    <GameProvider value={{ mission: copy.task, startedAt, finishedElapsedMs: null }}>
      {children}
    </GameProvider>
  )
}

// GameFrame を含むストーリー用。ミッション文はステージの文言から取る
export function withGame(stage: StageModule): Decorator {
  return (Story) => (
    <GameStory stage={stage}>
      <Story />
    </GameStory>
  )
}
