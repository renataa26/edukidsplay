import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useStore } from '../hooks/useStore'
import { speak, stopNarration, stopAllSfx } from '../services/audio'

export function CategoryCard({ to, title, subtitle, color, art, announce }: { to: string; title: string; subtitle: string; color: string; art: ReactNode; announce: string }) {
  const { settings } = useStore()
  return (
    <Link
      to={to}
      onClick={() => { stopNarration(); stopAllSfx(); if (!settings.muted) speak(announce, settings) }}
      className="card-press block rounded-[32px] p-4 sm:p-5 shadow-[0_8px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none"
      style={{ background: color }}
    >
      <div className="mx-auto h-24 w-24 sm:h-32 sm:w-32">{art}</div>
      <div className="mt-2 text-center text-lg sm:text-2xl font-extrabold leading-tight">{title}</div>
      <div className="text-center text-sm sm:text-base opacity-80">{subtitle}</div>
    </Link>
  )
}
