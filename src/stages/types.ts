import type { ReactNode } from 'react'
import type { Rank, StageDefinition, StageProps } from '../engine/types'
import type { Localized } from '../i18n'

// 罠ごとの文言。amount は清算での金額表示を上書きする(省略時は金額をそのまま表示)
export type TrapCopy = {
  label: string
  reveal: string
  amount?: (money: string) => string
}

// エンジンやリザルト画面が使う、全ステージ共通の文言
export type StageCopy<TrapId extends string> = {
  serviceName: string
  title: string
  task: string
  traps: Record<TrapId, TrapCopy>
  resultLines: Record<Rank, string>
}

export type StageModule<TrapId extends string = string> = {
  definition: StageDefinition<TrapId>
  copy: Localized<StageCopy<TrapId>>
  Component: (props: StageProps<TrapId>) => ReactNode
}
