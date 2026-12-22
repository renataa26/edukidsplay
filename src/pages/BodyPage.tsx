import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NavigationHeader } from '../components/NavigationHeader'
import { AudioButton } from '../components/AudioButton'
import { BodyCharacter } from '../art/Illustrations'
import { BODY_PARTS } from '../data/content'
import { useStore } from '../hooks/useStore'
import { speak, stopNarration, stopAllSfx, playSfx } from '../services/audio'

export function BodyPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const { settings, markLearned, addStar } = useStore()
  const item = BODY_PARTS.find(p => p.id === selected)

  const onPick = (id: string) => {
    const it = BODY_PARTS.find(p => p.id === id)
    if (!it) return
    setSelected(id)
    stopNarration(); stopAllSfx()
    markLearned('body', id)
    if (settings.muted) return
    playSfx('pop', settings.sfxVol * 0.7)
    speak(it.narration, settings)
    void addStar
  }

  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title="Tubuh Manusia" />
      <main className="max-w-5xl mx-auto px-4">
        <p className="text-center text-base sm:text-lg opacity-75 mb-2">Sentuh bagian tubuh untuk mendengar!</p>
        <div className="grid md:grid-cols-[1fr_1fr] gap-4 items-start">
          <div className="rounded-[32px] bg-white/70 p-3 sm:p-4 shadow-[0_8px_0_rgba(52,67,90,0.08)]">
            <div className="mx-auto w-full max-w-[220px] sm:max-w-[260px] aspect-[240/400] max-h-[62vh]">
              <BodyCharacter highlight={selected} onPick={onPick} />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-[32px] bg-white/80 p-5 text-center shadow-[0_8px_0_rgba(52,67,90,0.08)] min-h-[96px] sm:min-h-[150px] flex flex-col items-center justify-center">
              {item ? (
                <>
                  <div className="text-4xl sm:text-5xl font-black" style={{ color: '#34435A' }}>{item.name}</div>
                  <div className="text-lg mt-2 opacity-80">{item.narration}</div>
                  <div className="mt-3"><AudioButton text={item.narration} /></div>
                </>
              ) : (
                <div className="text-xl opacity-70">Sentuh salah satu bagian tubuh, ya!</div>
              )}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {BODY_PARTS.map(p => (
                <button key={p.id} onClick={() => onPick(p.id)}
                  className={`rounded-full px-4 py-2.5 text-base font-extrabold shadow-[0_4px_0_rgba(52,67,90,0.12)] active:translate-y-0.5 active:shadow-none ${selected === p.id ? 'ring-4 ring-sunny' : ''}`}
                  style={{ background: p.color === '#FFFFFF' ? '#F1F4F8' : p.color }}>
                  {p.name}
                </button>
              ))}
            </div>
            <Link to="/organ" className="card-press mt-2 block text-center rounded-[28px] bg-grape p-4 text-xl font-extrabold shadow-[0_6px_0_rgba(52,67,90,0.15)] active:translate-y-1 active:shadow-none">
              Kenali Organ Dalam
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
