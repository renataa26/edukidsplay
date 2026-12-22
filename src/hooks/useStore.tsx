import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import type { Settings } from '../types'
import { startMusic, stopMusic, stopNarration, stopAllSfx } from '../services/audio'

const DEFAULT_SETTINGS: Settings = { narratorVol: 0.8, sfxVol: 0.6, rate: 0.8, music: false, muted: false, lang: 'id' }

export interface Progress {
  stars: number
  learned: Record<string, string[]> // categoryId -> item ids
  correct: number
  attempts: number
}

const DEFAULT_PROGRESS: Progress = { stars: 0, learned: {}, correct: 0, attempts: 0 }

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return { ...fallback, ...JSON.parse(raw) } as T
  } catch { return fallback }
}

interface StoreCtx {
  settings: Settings
  setSettings: (s: Partial<Settings>) => void
  progress: Progress
  addStar: () => void
  recordCorrect: () => void
  recordAttempt: () => void
  markLearned: (category: string, id: string) => void
  resetProgress: () => void
  unlockedStickers: number
}

const Ctx = createContext<StoreCtx | null>(null)
const STICKERS_COUNT = 12
export const STARS_PER_STICKER = 3

export function StoreProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState<Settings>(() => load('edukids.settings', DEFAULT_SETTINGS))
  const [progress, setProgressState] = useState<Progress>(() => load('edukids.progress', DEFAULT_PROGRESS))

  useEffect(() => { localStorage.setItem('edukids.settings', JSON.stringify(settings)) }, [settings])
  useEffect(() => { localStorage.setItem('edukids.progress', JSON.stringify(progress)) }, [progress])

  useEffect(() => {
    if (settings.muted || !settings.music) stopMusic()
    else startMusic(0.05)
  }, [settings.muted, settings.music])

  useEffect(() => {
    if (settings.muted) { stopNarration(); stopAllSfx() }
  }, [settings.muted])

  const setSettings = useCallback((s: Partial<Settings>) => setSettingsState(prev => ({ ...prev, ...s })), [])
  const addStar = useCallback(() => setProgressState(p => ({ ...p, stars: p.stars + 1 })), [])
  const recordCorrect = useCallback(() => setProgressState(p => ({ ...p, stars: p.stars + 1, correct: p.correct + 1, attempts: p.attempts + 1 })), [])
  const recordAttempt = useCallback(() => setProgressState(p => ({ ...p, attempts: p.attempts + 1 })), [])
  const markLearned = useCallback((category: string, id: string) => {
    setProgressState(p => {
      const cur = p.learned[category] ?? []
      if (cur.includes(id)) return p
      return { ...p, learned: { ...p.learned, [category]: [...cur, id] } }
    })
  }, [])
  const resetProgress = useCallback(() => setProgressState(DEFAULT_PROGRESS), [])

  const unlockedStickers = Math.min(STICKERS_COUNT, Math.floor(progress.stars / STARS_PER_STICKER))

  return (
    <Ctx.Provider value={{ settings, setSettings, progress, addStar, recordCorrect, recordAttempt, markLearned, resetProgress, unlockedStickers }}>
      {children}
    </Ctx.Provider>
  )
}

export function useStore(): StoreCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
