/** Kartu berbasis emoji untuk kategori alphabet, numbers, colors, objects (tanpa foto) */
export function EmojiArt({ emoji, label }: { emoji: string; label?: string }) {
  return (
    <div role="img" aria-label={label} className="w-full h-full flex items-center justify-center select-none" style={{ fontSize: 'min(4.5rem, 18vw)' }}>
      {emoji}
    </div>
  )
}

/** Huruf besar berwarna untuk kategori alphabet */
export function LetterArt({ letter, upper = true }: { letter: string; upper?: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center select-none" aria-label={letter}>
      <span style={{ fontSize: 'min(5.5rem, 22vw)', fontWeight: 900, lineHeight: 1, color: '#34435A' }}>
        {upper ? letter : letter.toLowerCase()}
      </span>
    </div>
  )
}

/** Angka besar + lambang jumlah (titik-titik) untuk kategori numbers */
export function NumberArt({ value }: { value: number }) {
  const dots = Math.min(value, 10)
  return (
    <div className="w-full h-full flex flex-col items-center justify-center select-none" aria-label={String(value)}>
      <span style={{ fontSize: 'min(4.5rem, 18vw)', fontWeight: 900, lineHeight: 1, color: '#34435A' }}>{value}</span>
      <div className="flex flex-wrap justify-center gap-1 mt-1 max-w-[90px]">
        {Array.from({ length: dots }).map((_, i) => (
          <span key={i} className="rounded-full" style={{ width: 10, height: 10, background: '#34435A', opacity: 0.75 }} />
        ))}
      </div>
    </div>
  )
}
