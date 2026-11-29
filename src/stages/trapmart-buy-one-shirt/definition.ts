// 仕様: docs/stages/trapmart-buy-one-shirt.md
import type { StageDefinition } from '../../engine/types'

// 英語版は 100 円 = 1 ドルで表示するので、日英どちらでも自然な「90 円 / 90 セント」刻みにする。
// Forever の月額は T シャツと違う値にする(同じだと、確認画面の合計と清算の合計が偶然一致して紛らわしい)
export const prices = {
  shirt: 1990,
  secondShirt: 995,
  insurance: 490,
  express: 590,
  foreverMonthly: 1490,
  payFee: 290,
} as const

export type TrapId =
  | 'countdown'
  | 'scarcity'
  | 'viewers'
  | 'two-shirts'
  | 'insurance'
  | 'insurance-shame'
  | 'express'
  | 'forever'
  | 'newsletter'
  | 'pay-fee'

export const definition: StageDefinition<TrapId> = {
  id: 'trapmart-buy-one-shirt',
  service: 'trapmart',
  targetTimeMs: 60_000,
  traps: [
    { id: 'countdown', kind: 'flavor', patterns: ['fake-urgency'] },
    { id: 'scarcity', kind: 'flavor', patterns: ['fake-scarcity'] },
    { id: 'viewers', kind: 'flavor', patterns: ['fake-social-proof'] },
    {
      id: 'two-shirts',
      kind: 'damage',
      patterns: ['preselection'],
      damage: 'money',
      yen: prices.secondShirt,
      blocksGoal: true,
    },
    {
      id: 'insurance',
      kind: 'damage',
      patterns: ['sneaking-into-basket'],
      damage: 'money',
      yen: prices.insurance,
      blocksGoal: true,
    },
    {
      id: 'insurance-shame',
      kind: 'support',
      patterns: ['confirmshaming', 'visual-interference', 'fake-social-proof'],
      supports: 'insurance',
    },
    {
      id: 'express',
      kind: 'damage',
      patterns: ['preselection'],
      damage: 'money',
      yen: prices.express,
      blocksGoal: true,
    },
    {
      id: 'forever',
      kind: 'damage',
      patterns: ['hidden-subscription', 'hard-to-cancel'],
      damage: 'money',
      // 清算では初月の請求額で見せる(年額にすると他の被害が金額に表れなくなるため)
      yen: prices.foreverMonthly,
      blocksGoal: true,
    },
    {
      id: 'newsletter',
      kind: 'damage',
      patterns: ['trick-wording'],
      damage: 'time',
      yen: 0,
      blocksGoal: false,
    },
    {
      id: 'pay-fee',
      kind: 'damage',
      patterns: ['hidden-costs'],
      damage: 'money',
      yen: prices.payFee,
      blocksGoal: true,
    },
  ],
}

export type Order = {
  quantity: 1 | 2
  insurance: boolean
  shipping: 'express' | 'standard'
  forever: boolean
  // チェックを入れるとメールを受け取らない(紛らわしい言い回しの罠)
  newsletterOptOut: boolean
  payment: 'trapmart-pay' | 'card'
}

export const initialOrder: Order = {
  quantity: 2,
  insurance: true,
  shipping: 'express',
  forever: true,
  newsletterOptOut: false,
  payment: 'trapmart-pay',
}

export function triggeredTraps(order: Order): TrapId[] {
  const triggered: TrapId[] = []
  if (order.quantity === 2) {
    triggered.push('two-shirts')
  }
  if (order.insurance) {
    triggered.push('insurance')
  }
  if (order.shipping === 'express') {
    triggered.push('express')
  }
  if (order.forever) {
    triggered.push('forever')
  }
  if (!order.newsletterOptOut) {
    triggered.push('newsletter')
  }
  if (order.payment === 'trapmart-pay') {
    triggered.push('pay-fee')
  }
  return triggered
}

// 確認画面に表示する今回の支払額(定期購入の料金は含まない)
export function orderTotal(order: Order): number {
  return (
    prices.shirt +
    (order.quantity === 2 ? prices.secondShirt : 0) +
    (order.insurance ? prices.insurance : 0) +
    (order.shipping === 'express' ? prices.express : 0) +
    (order.payment === 'trapmart-pay' ? prices.payFee : 0)
  )
}
