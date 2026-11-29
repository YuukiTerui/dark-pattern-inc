// docs/dark-patterns.md の一覧と対応させる。名前と解説は i18n 辞書にある。

export const patternIds = [
  'confirmshaming',
  'trick-wording',
  'visual-interference',
  'preselection',
  'disguised-ads',
  'sneaking-into-basket',
  'hidden-costs',
  'drip-pricing',
  'hidden-subscription',
  'bait-and-switch',
  'hard-to-cancel',
  'obstruction',
  'comparison-prevention',
  'forced-action',
  'privacy-zuckering',
  'cookie-consent-trap',
  'nagging',
  'fake-urgency',
  'fake-scarcity',
  'fake-social-proof',
] as const

export type PatternId = (typeof patternIds)[number]
