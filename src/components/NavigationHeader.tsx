import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Volume2, VolumeX, Settings } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { stopNarration, stopAllSfx } from '../services/audio'
import { Mascot } from '../art/Mascot'

export function NavigationHeader({ title }: { title?: string }) {
  const nav = useNavigate()
  const { settings, setSettings } = useStore()
  const toggleMute = () => {
    const next = !settings.muted
    if (next) { stopNarration(); stopAllSfx() }
    setSettings({ muted: next })
  }
  return (
    <header className="flex items-center gap-3 px-4 pt-4 pb-2 max-w-5xl mx-auto w-full">
      <Link to="/" aria-label="Beranda" className="flex items-center gap-2 rounded-3xl bg-white/80 px-4 py-2.5 shadow-[0_4px_0_#E9DCC3] active:translate-y-0.5 active:shadow-none">
        <ArrowLeft size={24} strokeWidth={3} />
        <span className="text-lg hidden sm:inline">Beranda</span>
      </Link>
      {title ? (
        <h1 className="flex-1 text-center text-xl sm:text-2xl font-extrabold pr-2 truncate">{title}</h1>
      ) : (
        <div className="flex-1 flex items-center gap-2">
          <Mascot size={40} />
          <span className="text-xl font-extrabold">EduKids Play</span>
        </div>
      )}
      <Link to="/orangtua" aria-label="Pengaturan orang tua" className="rounded-full bg-white/80 w-12 h-12 flex items-center justify-center shadow-[0_4px_0_#E9DCC3] active:translate-y-0.5 active:shadow-none">
        <Settings size={24} strokeWidth={3} />
      </Link>
      <button
        onClick={toggleMute}
        aria-label={settings.muted ? 'Nyalakan suara' : 'Matikan suara'}
        aria-pressed={settings.muted}
        className="rounded-full bg-white/80 w-12 h-12 flex items-center justify-center shadow-[0_4px_0_#E9DCC3] active:translate-y-0.5 active:shadow-none"
      >
        {settings.muted ? <VolumeX size={26} strokeWidth={3} color="#F0524D" /> : <Volume2 size={26} strokeWidth={3} color="#34435A" />}
      </button>
    </header>
  )
}
