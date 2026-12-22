import { useRef, useState, type ReactNode } from 'react'
import type { LearningItem } from '../types'
import { useStore } from '../hooks/useStore'
import { speak, stopNarration, stopAllSfx, playSfx } from '../services/audio'
import { itemName, narrationFor } from '../data/content'
import { StarIcon } from '../art/Mascot'

interface Props {
  item: LearningItem
  art: ReactNode
  onFlash?: (item: LearningItem) => void
  compact?: boolean
}

export function LearningCard({ item, art, onFlash, compact }: Props) {
  const { settings, markLearned, addStar } = useStore()
  const [popping, setPopping] = useState(false)
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number; tx: string; ty: string }[]>([])
  const seq = useRef(0)

  const trigger = () => {
    const mySeq = ++seq.current
    setPopping(false)
    requestAnimationFrame(() => setPopping(true))
    window.setTimeout(() => setPopping(false), 650)

    // sparkles
    const burst = Array.from({ length: 6 }).map((_, i) => {
      const a = (i / 6) * Math.PI * 2
      return { id: mySeq * 10 + i, x: 50, y: 50, tx: `${Math.cos(a) * 60}px`, ty: `${Math.sin(a) * 60}px` }
    })
    setSparks(burst)
    window.setTimeout(() => setSparks([]), 900)

    stopNarration(); stopAllSfx()
    markLearned(item.category, item.id)
    if (settings.muted) return
    if (item.sfx) {
      playSfx(item.sfx, settings.sfxVol)
      window.setTimeout(() => {
        if (seq.current === mySeq) speak(narrationFor(item, settings.lang ?? 'id'), settings)
      }, 900)
    } else {
      speak(narrationFor(item, settings.lang ?? 'id'), settings)
    }
    onFlash?.(item)
    void addStar
  }

  return (
    <div className="relative">
      <button
        onClick={trigger}
        aria-label={`Dengarkan ${itemName(item, settings.lang ?? 'id')}`}
        className={`card-press w-full relative rounded-[28px] p-3 sm:p-4 shadow-[0_6px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none ${popping ? 'card-pop' : ''}`}
        style={{ background: item.color }}
      >
        <div className={`mx-auto ${compact ? 'h-20 w-20' : 'h-24 w-24 sm:h-32 sm:w-32 md:h-36 md:w-36'} ${popping ? 'wiggle' : ''}`}>{art}</div>
        <div className="mt-1 sm:mt-2 text-center text-base sm:text-xl font-extrabold">{itemName(item, settings.lang ?? 'id')}</div>
        {sparks.map(s => (
          <span key={s.id} className="spark" style={{ left: `${s.x}%`, top: `${s.y}%`, ['--tx' as string]: s.tx, ['--ty' as string]: s.ty }}>
            <StarIcon size={22} color="#FFD66B" />
          </span>
        ))}
      </button>
    </div>
  )
}
