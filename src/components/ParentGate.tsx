import { useRef, useState, type ReactNode } from 'react'

/* Gerbang orang tua: tekan & tahan 3 detik, lalu jawab soal tambah sederhana. */
export function ParentGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [holding, setHolding] = useState(0)
  const timer = useRef<number | null>(null)

  const start = () => {
    if (timer.current) return
    const t0 = Date.now()
    setHolding(1)
    timer.current = window.setInterval(() => {
      const p = Math.min(1, (Date.now() - t0) / 3000)
      setHolding(p)
      if (p >= 1) {
        if (timer.current) clearInterval(timer.current)
        timer.current = null
        setUnlocked(true)
      }
    }, 60)
  }
  const cancel = () => {
    if (timer.current) { clearInterval(timer.current); timer.current = null }
    setHolding(0)
  }

  if (unlocked) return <>{children}</>

  return (
    <div className="flex flex-col items-center justify-center py-10 gap-5 text-center max-w-md mx-auto">
      <div className="text-2xl font-extrabold">Khusus Orang Tua</div>
      <p className="text-base opacity-75">Tekan dan tahan tombol di bawah selama 3 detik.</p>
      <button
        onPointerDown={start} onPointerUp={cancel} onPointerLeave={cancel} onPointerCancel={cancel}
        className="relative overflow-hidden select-none rounded-full bg-grape px-8 py-5 text-xl font-extrabold shadow-[0_6px_0_rgba(52,67,90,0.2)]"
        style={{ touchAction: 'none' }}
      >
        <span className="absolute inset-0 origin-left bg-white/40" style={{ transform: `scaleX(${holding})`, transition: 'transform 60ms linear' }} />
        <span className="relative">Tahan di sini</span>
      </button>
      <button onClick={() => window.history.back()} className="text-base underline opacity-70">Kembali</button>
    </div>
  )
}
