import type { StageModule } from '../types'
import { definition, type TrapId } from './definition'
import { copy } from './messages'
import { TrapMartBuyOneShirt } from './TrapMartBuyOneShirt'

export const trapmartBuyOneShirt: StageModule<TrapId> = {
  definition,
  copy,
  Component: TrapMartBuyOneShirt,
}
