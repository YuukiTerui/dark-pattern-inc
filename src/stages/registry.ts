import { trapmartBuyOneShirt } from './trapmart-buy-one-shirt'
import type { StageModule } from './types'

export const stages: readonly StageModule[] = [trapmartBuyOneShirt]

export function findStage(id: string | undefined): StageModule | undefined {
  return stages.find((stage) => stage.definition.id === id)
}
