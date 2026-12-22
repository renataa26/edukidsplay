export function Mascot({ size = 160, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="52" cy="48" r="26" fill="#C98B4A" /><circle cx="148" cy="48" r="26" fill="#C98B4A" />
      <circle cx="52" cy="48" r="13" fill="#F2C49B" /><circle cx="148" cy="48" r="13" fill="#F2C49B" />
      <ellipse cx="100" cy="115" rx="66" ry="60" fill="#D9A066" />
      <ellipse cx="100" cy="140" rx="34" ry="26" fill="#FBEBD2" />
      <circle cx="76" cy="100" r="9" fill="#34435A" /><circle cx="124" cy="100" r="9" fill="#34435A" />
      <circle cx="79" cy="97" r="3" fill="#fff" /><circle cx="127" cy="97" r="3" fill="#fff" />
      <ellipse cx="100" cy="124" rx="13" ry="10" fill="#34435A" />
      <ellipse cx="100" cy="129" rx="5" ry="3.5" fill="#6B5A4A" />
      <path d="M88 140 Q100 152 112 140" stroke="#34435A" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="124" r="9" fill="#FFB5CC" opacity=".7" /><circle cx="138" cy="124" r="9" fill="#FFB5CC" opacity=".7" />
    </svg>
  )
}

export function StarIcon({ size = 24, color = '#FFD66B' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill={color} stroke="#F2B93B" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}

const STICKER_EMOJI: Record<string, string> = {
  bear: '🐻', star: '⭐', flower: '🌸', rainbow: '🌈', butterfly: '🦋', balloon: '🎈',
  cat: '🐱', car: '🚗', apple: '🍎', sun: '☀️', fish: '🐟', rocket: '🚀',
}
export function Sticker({ id, locked, size = 64 }: { id: string; locked?: boolean; size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-2xl"
      style={{ width: size, height: size, background: locked ? '#EFE7D8' : '#FFF3C4', filter: locked ? 'grayscale(1)' : undefined, opacity: locked ? 0.45 : 1, fontSize: size * 0.5 }}
    >
      <span>{locked ? '🔒' : STICKER_EMOJI[id] ?? '⭐'}</span>
    </div>
  )
}
