import { describe, expect, it } from 'vitest'
import { patternsOf, rankOf, scoreStage } from './scoring'
import type { StageDefinition } from './types'

type TrapId = 'countdown' | 'extra' | 'shame' | 'newsletter'

const definition: StageDefinition<TrapId> = {
  id: 'test-stage',
  service: 'test',
  targetTimeMs: 60_000,
  traps: [
    { id: 'countdown', kind: 'flavor', patterns: ['fake-urgency'] },
    {
      id: 'extra',
      kind: 'damage',
      patterns: ['sneaking-into-basket'],
      damage: 'money',
      yen: 480,
      blocksGoal: true,
    },
    { id: 'shame', kind: 'support', patterns: ['confirmshaming'], supports: 'extra' },
    {
      id: 'newsletter',
      kind: 'damage',
      patterns: ['trick-wording'],
      damage: 'time',
      yen: 0,
      blocksGoal: false,
    },
  ],
}

describe('rankOf', () => {
  it.each([
    [0, 60_000, 'S'],
    [0, 60_001, 'A'],
    [1, 10_000, 'B'],
    [2, 10_000, 'C'],
    [3, 10_000, 'C'],
    [4, 10_000, 'D'],
  ] as const)('被害 %i 件・%i ms → %s', (count, elapsed, rank) => {
    expect(rankOf(count, elapsed, 60_000)).toBe(rank)
  })
})

describe('scoreStage', () => {
  it('被害ゼロなら達成になり、被害の罠はすべて回避扱いになる', () => {
    const result = scoreStage(definition, [], 30_000)
    expect(result.outcome).toBe('achieved')
    expect(result.rank).toBe('S')
    expect(result.totalYen).toBe(0)
    expect(result.avoided.map((trap) => trap.id)).toEqual(['extra', 'newsletter'])
    expect(result.flavor.map((trap) => trap.id)).toEqual(['countdown'])
  })

  it('ゴールを妨げない被害だけなら、達成のままランクが下がる', () => {
    const result = scoreStage(definition, ['newsletter'], 30_000)
    expect(result.outcome).toBe('achieved')
    expect(result.rank).toBe('B')
  })

  it('ゴールを妨げる被害があれば「達成したつもり」になり、金額を合計する', () => {
    const result = scoreStage(definition, ['extra', 'newsletter'], 30_000)
    expect(result.outcome).toBe('pseudo')
    expect(result.totalYen).toBe(480)
    expect(result.triggered.map((trap) => trap.id)).toEqual(['extra', 'newsletter'])
  })
})

describe('patternsOf', () => {
  it('補助の罠のパターンを、支えている罠に含める', () => {
    const extra = scoreStage(definition, ['extra'], 0).triggered[0]
    expect(patternsOf(definition, extra)).toEqual(['sneaking-into-basket', 'confirmshaming'])
  })
})
