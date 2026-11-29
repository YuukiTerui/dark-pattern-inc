import type { PatternId } from '../patterns'

export type DamageKind = 'money' | 'privacy' | 'time'

export type Rank = 'S' | 'A' | 'B' | 'C' | 'D'

// 罠の種別の定義は docs/stages/_template.md を参照
export type DamageTrap<TrapId extends string = string> = {
  id: TrapId
  kind: 'damage'
  patterns: readonly PatternId[]
  damage: DamageKind
  // 清算に載せる金額(円)。お金以外の被害は 0
  yen: number
  blocksGoal: boolean
}

export type SupportTrap<TrapId extends string = string> = {
  id: TrapId
  kind: 'support'
  patterns: readonly PatternId[]
  supports: TrapId
}

export type FlavorTrap<TrapId extends string = string> = {
  id: TrapId
  kind: 'flavor'
  patterns: readonly PatternId[]
}

export type Trap<TrapId extends string = string> =
  | DamageTrap<TrapId>
  | SupportTrap<TrapId>
  | FlavorTrap<TrapId>

export type StageDefinition<TrapId extends string = string> = {
  id: string
  service: string
  targetTimeMs: number
  traps: readonly Trap<TrapId>[]
}

export type StageResult<TrapId extends string = string> = {
  outcome: 'achieved' | 'pseudo'
  rank: Rank
  elapsedMs: number
  totalYen: number
  triggered: DamageTrap<TrapId>[]
  avoided: DamageTrap<TrapId>[]
  flavor: FlavorTrap<TrapId>[]
}

// ステージの UI はゴール到達時に、発動した被害の罠の ID を報告するだけ。採点はエンジンが行う
export type StageProps<TrapId extends string = string> = {
  onGoal: (triggered: readonly TrapId[]) => void
  onShowResult: () => void
}
