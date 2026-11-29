import { createContext, useContext } from 'react'

// プレイ中のゲーム情報。ステージの画面を囲む GameFrame が使う
export type GameState = {
  mission: string
  startedAt: number
  // ゴール到達でタイムが止まったら、その時点の経過時間が入る
  finishedElapsedMs: number | null
}

const GameContext = createContext<GameState | null>(null)

export const GameProvider = GameContext.Provider

export function useGame(): GameState {
  const game = useContext(GameContext)
  if (!game) {
    throw new Error('GameProvider の外で useGame が呼ばれました')
  }
  return game
}
