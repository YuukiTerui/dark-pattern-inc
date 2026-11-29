import type { PatternId } from '../patterns'
import type { DamageTrap, FlavorTrap, Rank, StageDefinition, StageResult } from './types'

// ランクの基準は docs/game-design.md を参照
export function rankOf(triggeredCount: number, elapsedMs: number, targetTimeMs: number): Rank {
  if (triggeredCount === 0) {
    return elapsedMs <= targetTimeMs ? 'S' : 'A'
  }
  if (triggeredCount === 1) {
    return 'B'
  }
  if (triggeredCount <= 3) {
    return 'C'
  }
  return 'D'
}

export function scoreStage<TrapId extends string>(
  definition: StageDefinition<TrapId>,
  triggeredIds: readonly TrapId[],
  elapsedMs: number,
): StageResult<TrapId> {
  const damageTraps = definition.traps.filter(
    (trap): trap is DamageTrap<TrapId> => trap.kind === 'damage',
  )
  const triggered = damageTraps.filter((trap) => triggeredIds.includes(trap.id))
  const avoided = damageTraps.filter((trap) => !triggeredIds.includes(trap.id))
  const flavor = definition.traps.filter(
    (trap): trap is FlavorTrap<TrapId> => trap.kind === 'flavor',
  )

  return {
    outcome: triggered.some((trap) => trap.blocksGoal) ? 'pseudo' : 'achieved',
    rank: rankOf(triggered.length, elapsedMs, definition.targetTimeMs),
    elapsedMs,
    totalYen: triggered.reduce((sum, trap) => sum + trap.yen, 0),
    triggered,
    avoided,
    flavor,
  }
}

// 補助の罠のパターンは、支えている被害の罠のパターンとして扱う
export function patternsOf<TrapId extends string>(
  definition: StageDefinition<TrapId>,
  trap: DamageTrap<TrapId> | FlavorTrap<TrapId>,
): PatternId[] {
  const supporting = definition.traps.flatMap((other) =>
    other.kind === 'support' && other.supports === trap.id ? other.patterns : [],
  )
  return [...new Set([...trap.patterns, ...supporting])]
}
