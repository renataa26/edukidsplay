import { RotateCcw } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { speak, stopNarration, stopAllSfx } from '../services/audio'

export function AudioButton({ text, label = 'Ulang suara' }: { text: string; label?: string }) {
  const { settings } = useStore()
  return (
    <button
      onClick={() => { stopNarration(); stopAllSfx(); if (!settings.muted) speak(text, settings) }}
      aria-label={label}
      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-extrabold shadow-[0_4px_0_#E9DCC3] active:translate-y-0.5 active:shadow-none"
    >
      <RotateCcw size={22} strokeWidth={3} color="#6CCBFF" /> Ulangi
    </button>
  )
}
