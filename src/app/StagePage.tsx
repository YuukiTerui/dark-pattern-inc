import { useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { scoreStage } from '../engine/scoring'
import type { StageResult } from '../engine/types'
import { GameProvider } from '../frame/GameContext'
import { useLocale, useLocalized, useMessages } from '../i18n'
import { findStage } from '../stages/registry'
import type { StageModule } from '../stages/types'
import { ResultScreen } from './ResultScreen'

type Phase = 'intro' | 'playing' | 'result'

export function TaskIntro({ stage, onStart }: { stage: StageModule; onStart: () => void }) {
  const m = useMessages()
  const copy = useLocalized(stage.copy)

  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-900 p-4 text-white">
      <div className="w-full max-w-md space-y-6 text-center">
        <p className="text-sm font-bold tracking-widest text-slate-400">{copy.serviceName}</p>
        <div className="space-y-2">
          <p className="text-xs font-bold tracking-widest text-amber-400">{m.intro.mission}</p>
          <h1 className="text-2xl font-black leading-snug">{copy.task}</h1>
        </div>
        <button
          type="button"
          onClick={onStart}
          className="w-full rounded-full bg-amber-400 px-6 py-4 text-lg font-black text-slate-900 hover:bg-amber-300"
        >
          {m.intro.start}
        </button>
        <p className="text-xs text-slate-400">{m.intro.privacyNote}</p>
      </div>
    </div>
  )
}

function StageRun({ stage, onRetry }: { stage: StageModule; onRetry: () => void }) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [result, setResult] = useState<StageResult | null>(null)
  const [startedAt, setStartedAt] = useState(0)
  const copy = useLocalized(stage.copy)

  if (phase === 'intro') {
    return (
      <TaskIntro
        stage={stage}
        onStart={() => {
          setStartedAt(performance.now())
          setPhase('playing')
        }}
      />
    )
  }

  if (phase === 'result' && result) {
    return <ResultScreen stage={stage} result={result} onRetry={onRetry} />
  }

  const { Component } = stage
  return (
    <GameProvider
      value={{
        mission: copy.task,
        startedAt,
        finishedElapsedMs: result?.elapsedMs ?? null,
      }}
    >
      <Component
        onGoal={(triggered) => {
          // タイムは注文確定などのゴール到達時点で止める
          setResult(scoreStage(stage.definition, triggered, performance.now() - startedAt))
        }}
        onShowResult={() => {
          window.scrollTo(0, 0)
          setPhase('result')
        }}
      />
    </GameProvider>
  )
}

export function StagePage() {
  const { stageId } = useParams()
  const locale = useLocale()
  const stage = findStage(stageId)
  // リトライ時は key を変えて、ステージの状態をすべて初期化する
  const [attempt, setAttempt] = useState(0)

  if (!stage) {
    return <Navigate to={`/${locale}`} replace />
  }

  return <StageRun key={attempt} stage={stage} onRetry={() => setAttempt(attempt + 1)} />
}
