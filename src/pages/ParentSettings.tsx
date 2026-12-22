import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ParentGate } from '../components/ParentGate'
import { useStore } from '../hooks/useStore'
import { CATEGORIES, ALL_ITEMS } from '../data/content'
import { speak, stopAllSfx, stopNarration } from '../services/audio'

function Slider({ label, value, min, max, step, onChange, format }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  return (
    <label className="block rounded-3xl bg-white/80 p-4 shadow-[0_4px_0_rgba(52,67,90,0.08)]">
      <div className="flex justify-between text-lg font-extrabold"><span>{label}</span><span className="opacity-70">{format ? format(value) : `${Math.round(value * 100)}%`}</span></div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))}
        className="w-full mt-2 accent-[#6CCBFF] h-8" />
    </label>
  )
}

export function ParentSettingsPage() {
  const { settings, setSettings, progress, resetProgress, unlockedStickers } = useStore()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="min-h-full pb-10">
      <header className="flex items-center gap-3 px-4 pt-4 pb-2 max-w-2xl mx-auto w-full">
        <Link to="/" className="rounded-3xl bg-white/80 px-4 py-2.5 shadow-[0_4px_0_#E9DCC3] text-lg">← Beranda</Link>
        <h1 className="flex-1 text-center text-xl sm:text-2xl font-extrabold">Pengaturan Orang Tua</h1>
        <span className="w-12" />
      </header>
      <main className="max-w-2xl mx-auto px-4">
        <ParentGate>
          <div className="grid gap-3 fade-in">
            <Slider label="Volume narator" value={settings.narratorVol} min={0} max={1} step={0.05} onChange={v => setSettings({ narratorVol: v })} />
            <Slider label="Volume efek suara" value={settings.sfxVol} min={0} max={1} step={0.05} onChange={v => { setSettings({ sfxVol: v }); stopAllSfx() }} />
            <Slider label="Kecepatan narator" value={settings.rate} min={0.5} max={1.2} step={0.05} onChange={v => setSettings({ rate: v })} format={v => `${v.toFixed(2)}x`} />

            <div className="flex items-center justify-between rounded-3xl bg-white/80 p-4 shadow-[0_4px_0_rgba(52,67,90,0.08)]">
              <span className="text-lg font-extrabold">Bahasa / Language</span>
              <div className="flex rounded-full bg-black/10 p-1">
                {(['id', 'en'] as const).map(l => (
                  <button key={l} onClick={() => { setSettings({ lang: l }) }}
                    className={`rounded-full px-4 py-2 text-base font-extrabold transition-colors ${(settings.lang ?? 'id') === l ? 'bg-white shadow' : 'opacity-60'}`}>
                    {l === 'id' ? '🇮🇩 Indonesia' : '🇬🇧 English'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-3xl bg-white/80 p-4 shadow-[0_4px_0_rgba(52,67,90,0.08)]">
              <span className="text-lg font-extrabold">Musik latar</span>
              <button role="switch" aria-checked={settings.music} onClick={() => setSettings({ music: !settings.music })}
                className={`w-16 h-9 rounded-full p-1 transition-colors ${settings.music ? 'bg-secondary' : 'bg-black/15'}`}>
                <span className={`block w-7 h-7 rounded-full bg-white shadow transition-transform ${settings.music ? 'translate-x-7' : ''}`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-white/80 p-4 shadow-[0_4px_0_rgba(52,67,90,0.08)]">
              <span className="text-lg font-extrabold">Bisukan semua suara</span>
              <button role="switch" aria-checked={settings.muted} onClick={() => { if (!settings.muted) { stopNarration(); stopAllSfx() } setSettings({ muted: !settings.muted }) }}
                className={`w-16 h-9 rounded-full p-1 transition-colors ${settings.muted ? 'bg-pinky' : 'bg-black/15'}`}>
                <span className={`block w-7 h-7 rounded-full bg-white shadow transition-transform ${settings.muted ? 'translate-x-7' : ''}`} />
              </button>
            </div>

            <button onClick={() => { stopNarration(); stopAllSfx(); if (!settings.muted) speak('Ini contoh suara narator.', settings) }}
              className="rounded-3xl bg-primary px-5 py-4 text-lg font-extrabold shadow-[0_4px_0_rgba(52,67,90,0.15)] active:translate-y-0.5 active:shadow-none">
              Coba suara narator
            </button>

            <h2 className="text-xl font-extrabold mt-3">Progres Belajar</h2>
            <div className="rounded-3xl bg-white/80 p-4 shadow-[0_4px_0_rgba(52,67,90,0.08)] grid gap-2 text-base">
              <div className="flex justify-between"><span>Bintang terkumpul</span><span className="font-extrabold">{progress.stars}</span></div>
              <div className="flex justify-between"><span>Stiker terbuka</span><span className="font-extrabold">{unlockedStickers}/12</span></div>
              <div className="flex justify-between"><span>Jawaban benar</span><span className="font-extrabold">{progress.correct}</span></div>
              <div className="flex justify-between"><span>Total percobaan</span><span className="font-extrabold">{progress.attempts}</span></div>
              {CATEGORIES.map(c => (
                <div key={c.id} className="flex justify-between"><span>{c.title}</span><span className="font-extrabold">{(progress.learned[c.id]?.length ?? 0)}/{ALL_ITEMS[c.id].length}</span></div>
              ))}
            </div>

            {!confirming ? (
              <button onClick={() => setConfirming(true)} className="rounded-3xl bg-pinky px-5 py-4 text-lg font-extrabold shadow-[0_4px_0_rgba(52,67,90,0.15)] active:translate-y-0.5 active:shadow-none">
                Reset progres
              </button>
            ) : (
              <div className="rounded-3xl bg-pinky/60 p-4 grid gap-3">
                <div className="text-lg font-extrabold">Yakin mau menghapus semua bintang dan progres?</div>
                <div className="flex gap-3">
                  <button onClick={() => { resetProgress(); setConfirming(false) }} className="flex-1 rounded-2xl bg-white px-4 py-3 font-extrabold">Ya, reset</button>
                  <button onClick={() => setConfirming(false)} className="flex-1 rounded-2xl bg-ink text-white px-4 py-3 font-extrabold">Batal</button>
                </div>
              </div>
            )}
            <p className="text-sm opacity-60 mt-2">Semua pengaturan dan progres disimpan hanya di perangkat ini. Tidak ada akun, iklan, kamera, atau mikrofon.</p>
          </div>
        </ParentGate>
      </main>
    </div>
  )
}
