import type { Settings } from '../types'

/* ---------------- Sound effects: disintesis via Web Audio API ---------------- */
let ctx: AudioContext | null = null
let sfxNodes: { stop: () => void } | null = null

function getCtx(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export function stopSfx() {
  if (sfxNodes) {
    try { sfxNodes.stop() } catch { /* ignore */ }
    sfxNodes = null
  }
}

interface ToneOpts { freq: number; to?: number; dur: number; type?: OscillatorType; gain?: number; delay?: number; vibrato?: number }

function playTones(opts: ToneOpts[]): () => void {
  const ac = getCtx()
  const master = ac.createGain()
  master.gain.value = 1
  master.connect(ac.destination)
  const stops: (() => void)[] = []
  for (const o of opts) {
    const t0 = ac.currentTime + (o.delay ?? 0)
    const osc = ac.createOscillator()
    osc.type = o.type ?? 'sine'
    osc.frequency.setValueAtTime(o.freq, t0)
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t0 + o.dur)
    const g = ac.createGain()
    const peak = o.gain ?? 0.2
    g.gain.setValueAtTime(0.0001, t0)
    g.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.04, o.dur * 0.2))
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur)
    if (o.vibrato) {
      const lfo = ac.createOscillator()
      const lg = ac.createGain()
      lfo.frequency.value = o.vibrato
      lg.gain.value = o.freq * 0.06
      lfo.connect(lg); lg.connect(osc.frequency)
      lfo.start(t0); lfo.stop(t0 + o.dur)
    }
    osc.connect(g); g.connect(master)
    osc.start(t0); osc.stop(t0 + o.dur + 0.02)
    stops.push(() => { try { osc.stop() } catch { /* */ } })
  }
  return () => { stops.forEach(s => s()); try { master.disconnect() } catch { /* */ } }
}

const SFX_LIB: Record<string, (vol: number) => () => void> = {
  meow: v => playTones([{ freq: 620, to: 900, dur: 0.28, type: 'triangle', gain: v, vibrato: 7 }, { freq: 880, to: 520, dur: 0.45, type: 'triangle', gain: v, delay: 0.3, vibrato: 6 }]),
  woof: v => playTones([{ freq: 260, to: 150, dur: 0.18, type: 'sawtooth', gain: v * 0.7 }, { freq: 240, to: 140, dur: 0.2, type: 'sawtooth', gain: v * 0.7, delay: 0.28 }]),
  moo: v => playTones([{ freq: 130, to: 105, dur: 0.8, type: 'sawtooth', gain: v * 0.6, vibrato: 5 }]),
  cluck: v => playTones([{ freq: 520, to: 380, dur: 0.09, type: 'square', gain: v * 0.4 }, { freq: 520, to: 380, dur: 0.09, type: 'square', gain: v * 0.4, delay: 0.14 }, { freq: 620, to: 760, dur: 0.22, type: 'square', gain: v * 0.4, delay: 0.3 }]),
  quack: v => playTones([{ freq: 300, to: 220, dur: 0.15, type: 'square', gain: v * 0.45, vibrato: 18 }, { freq: 300, to: 220, dur: 0.15, type: 'square', gain: v * 0.45, delay: 0.2, vibrato: 18 }]),
  bleat: v => playTones([{ freq: 440, to: 400, dur: 0.55, type: 'sawtooth', gain: v * 0.5, vibrato: 16 }]),
  neigh: v => playTones([{ freq: 700, to: 320, dur: 0.7, type: 'sawtooth', gain: v * 0.5, vibrato: 22 }]),
  chirp: v => playTones([{ freq: 1900, to: 2900, dur: 0.1, gain: v * 0.5 }, { freq: 2100, to: 3200, dur: 0.1, gain: v * 0.5, delay: 0.14 }, { freq: 2000, to: 2800, dur: 0.12, gain: v * 0.5, delay: 0.34 }]),
  elephant: v => playTones([{ freq: 150, to: 260, dur: 0.6, type: 'sawtooth', gain: v * 0.7 }, { freq: 260, to: 170, dur: 0.4, type: 'sawtooth', gain: v * 0.7, delay: 0.62 }]),
  roar: v => playTones([{ freq: 110, to: 75, dur: 0.9, type: 'sawtooth', gain: v * 0.75, vibrato: 9 }]),
  car: v => playTones([{ freq: 95, dur: 0.7, type: 'sawtooth', gain: v * 0.4 }, { freq: 190, dur: 0.7, type: 'triangle', gain: v * 0.25 }]),
  bus: v => playTones([{ freq: 70, dur: 0.9, type: 'sawtooth', gain: v * 0.5 }, { freq: 140, dur: 0.9, type: 'square', gain: v * 0.2 }]),
  truck: v => playTones([{ freq: 60, dur: 0.8, type: 'sawtooth', gain: v * 0.55 }, { freq: 120, dur: 0.8, type: 'square', gain: v * 0.2 }]),
  motor: v => playTones([{ freq: 160, to: 240, dur: 0.6, type: 'square', gain: v * 0.35, vibrato: 30 }]),
  bell: v => playTones([{ freq: 1560, dur: 0.35, gain: v * 0.45 }, { freq: 2090, dur: 0.45, gain: v * 0.35, delay: 0.12 }]),
  train: v => playTones([{ freq: 330, dur: 0.3, type: 'triangle', gain: v * 0.5 }, { freq: 392, dur: 0.5, type: 'triangle', gain: v * 0.5, delay: 0.15 }, { freq: 80, dur: 1.2, type: 'sawtooth', gain: v * 0.3, delay: 0.35 }]),
  siren: v => playTones([{ freq: 620, to: 900, dur: 0.45, gain: v * 0.4 }, { freq: 900, to: 620, dur: 0.45, gain: v * 0.4, delay: 0.5 }]),
  plane: v => playTones([{ freq: 180, to: 240, dur: 1.0, type: 'sawtooth', gain: v * 0.4 }, { freq: 360, dur: 1.0, type: 'triangle', gain: v * 0.15 }]),
  helicopter: v => playTones([{ freq: 90, dur: 1.0, type: 'square', gain: v * 0.35, vibrato: 14 }]),
  horn: v => playTones([{ freq: 220, dur: 0.9, type: 'sawtooth', gain: v * 0.5 }, { freq: 277, dur: 0.9, type: 'sawtooth', gain: v * 0.4 }]),
  horn2: v => playTones([{ freq: 330, dur: 0.6, type: 'triangle', gain: v * 0.5 }]),
  sonar: v => playTones([{ freq: 1200, to: 900, dur: 0.4, gain: v * 0.4 }, { freq: 1200, to: 900, dur: 0.4, gain: v * 0.3, delay: 0.55 }]),
  ribbit: v => playTones([{ freq: 180, to: 300, dur: 0.12, type: 'square', gain: v * 0.4, vibrato: 40 }, { freq: 180, to: 300, dur: 0.12, type: 'square', gain: v * 0.4, delay: 0.16, vibrato: 40 }]),
  buzz: v => playTones([{ freq: 220, dur: 0.9, type: 'sawtooth', gain: v * 0.35, vibrato: 60 }]),
  siren2: v => playTones([{ freq: 700, to: 1000, dur: 0.35, type: 'square', gain: v * 0.3 }, { freq: 1000, to: 700, dur: 0.35, type: 'square', gain: v * 0.3, delay: 0.4 }]),
  pop: v => playTones([{ freq: 600, to: 1100, dur: 0.12, gain: v * 0.5 }]),
  ding: v => playTones([{ freq: 880, dur: 0.16, gain: v * 0.4 }, { freq: 1320, dur: 0.3, gain: v * 0.4, delay: 0.1 }]),
  soft: v => playTones([{ freq: 330, to: 280, dur: 0.2, gain: v * 0.35 }]),
  // suara hewan tambahan
  baa: v => playTones([{ freq: 380, to: 340, dur: 0.5, type: 'sawtooth', gain: v * 0.4, vibrato: 12 }]),
  oink: v => playTones([{ freq: 240, to: 180, dur: 0.14, type: 'square', gain: v * 0.4 }, { freq: 260, to: 190, dur: 0.14, type: 'square', gain: v * 0.4, delay: 0.2 }]),
  goose: v => playTones([{ freq: 420, to: 300, dur: 0.22, type: 'square', gain: v * 0.35, vibrato: 25 }, { freq: 440, to: 310, dur: 0.22, type: 'square', gain: v * 0.35, delay: 0.3, vibrato: 25 }]),
  crow: v => playTones([{ freq: 540, dur: 0.15, type: 'square', gain: v * 0.4 }, { freq: 600, dur: 0.15, type: 'square', gain: v * 0.4, delay: 0.2 }, { freq: 540, dur: 0.3, type: 'square', gain: v * 0.4, delay: 0.4, to: 420 }]),
  squeak: v => playTones([{ freq: 1800, to: 2400, dur: 0.08, gain: v * 0.35 }, { freq: 1900, to: 2300, dur: 0.08, gain: v * 0.35, delay: 0.14 }]),
  camel: v => playTones([{ freq: 160, to: 200, dur: 0.35, type: 'sawtooth', gain: v * 0.4 }, { freq: 180, to: 140, dur: 0.3, type: 'sawtooth', gain: v * 0.35, delay: 0.4 }]),
  donkey: v => playTones([{ freq: 320, to: 420, dur: 0.4, type: 'sawtooth', gain: v * 0.45, vibrato: 10 }, { freq: 380, to: 260, dur: 0.5, type: 'sawtooth', gain: v * 0.45, delay: 0.45, vibrato: 14 }]),
  growl: v => playTones([{ freq: 90, to: 70, dur: 0.5, type: 'sawtooth', gain: v * 0.55, vibrato: 20 }]),
  howl: v => playTones([{ freq: 420, to: 620, dur: 0.7, gain: v * 0.35, vibrato: 5 }, { freq: 620, to: 380, dur: 0.8, gain: v * 0.3, delay: 0.72, vibrato: 5 }]),
  hiss: v => playTones([{ freq: 2400, to: 1800, dur: 0.5, type: 'square', gain: v * 0.12 }]),
  whale: v => playTones([{ freq: 220, to: 140, dur: 1.2, gain: v * 0.4, vibrato: 4 }]),
  dolphin: v => playTones([{ freq: 1600, to: 2600, dur: 0.12, gain: v * 0.35 }, { freq: 2400, to: 1800, dur: 0.12, gain: v * 0.3, delay: 0.15 }, { freq: 1800, to: 2800, dur: 0.1, gain: v * 0.3, delay: 0.32 }]),
  seal: v => playTones([{ freq: 320, to: 220, dur: 0.18, type: 'sawtooth', gain: v * 0.4 }, { freq: 300, to: 200, dur: 0.18, type: 'sawtooth', gain: v * 0.4, delay: 0.22 }]),
  eagle: v => playTones([{ freq: 1400, to: 1000, dur: 0.25, gain: v * 0.25 }, { freq: 1300, to: 900, dur: 0.2, gain: v * 0.2, delay: 0.3 }]),
  owl: v => playTones([{ freq: 340, to: 300, dur: 0.25, gain: v * 0.4 }, { freq: 330, to: 290, dur: 0.25, gain: v * 0.4, delay: 0.4 }]),
  parrot: v => playTones([{ freq: 900, to: 1400, dur: 0.1, gain: v * 0.35 }, { freq: 1300, to: 900, dur: 0.1, gain: v * 0.35, delay: 0.12 }]),
  woodpecker: v => playTones([{ freq: 1200, dur: 0.05, type: 'square', gain: v * 0.4 }, { freq: 1200, dur: 0.05, type: 'square', gain: v * 0.4, delay: 0.1 }, { freq: 1200, dur: 0.05, type: 'square', gain: v * 0.4, delay: 0.2 }]),
  gecko: v => playTones([{ freq: 500, to: 700, dur: 0.15, type: 'square', gain: v * 0.3 }, { freq: 500, to: 700, dur: 0.15, type: 'square', gain: v * 0.3, delay: 0.3 }]),
  hyena: v => playTones([{ freq: 600, to: 400, dur: 0.15, gain: v * 0.35 }, { freq: 620, to: 420, dur: 0.15, gain: v * 0.35, delay: 0.18 }, { freq: 580, to: 380, dur: 0.15, gain: v * 0.35, delay: 0.36 }]),
  jet: v => playTones([{ freq: 200, to: 600, dur: 1.2, type: 'sawtooth', gain: v * 0.3 }]),
  rocket: v => playTones([{ freq: 120, to: 400, dur: 1.4, type: 'sawtooth', gain: v * 0.35 }]),
  // barang
  snip: v => playTones([{ freq: 2000, dur: 0.06, type: 'square', gain: v * 0.3 }, { freq: 1600, dur: 0.06, type: 'square', gain: v * 0.3, delay: 0.1 }]),
  rain: v => playTones([{ freq: 3000, dur: 0.4, type: 'square', gain: v * 0.08 }, { freq: 2600, dur: 0.4, type: 'square', gain: v * 0.08, delay: 0.3 }]),
  tick: v => playTones([{ freq: 1400, dur: 0.04, type: 'square', gain: v * 0.3 }, { freq: 1200, dur: 0.04, type: 'square', gain: v * 0.2, delay: 0.5 }]),
  jingle: v => playTones([{ freq: 1600, dur: 0.15, gain: v * 0.3 }, { freq: 2100, dur: 0.2, gain: v * 0.3, delay: 0.1 }]),
  clink: v => playTones([{ freq: 2200, dur: 0.12, gain: v * 0.25 }, { freq: 2800, dur: 0.15, gain: v * 0.2, delay: 0.05 }]),
  ring: v => playTones([{ freq: 1000, to: 900, dur: 0.25, gain: v * 0.35 }, { freq: 1000, to: 900, dur: 0.25, gain: v * 0.35, delay: 0.35 }]),
  bounce: v => playTones([{ freq: 300, to: 500, dur: 0.1, gain: v * 0.4 }, { freq: 300, to: 500, dur: 0.1, gain: v * 0.4, delay: 0.18 }]),
  strum: v => playTones([{ freq: 330, dur: 0.3, type: 'triangle', gain: v * 0.3 }, { freq: 440, dur: 0.3, type: 'triangle', gain: v * 0.25, delay: 0.05 }, { freq: 550, dur: 0.35, type: 'triangle', gain: v * 0.2, delay: 0.1 }]),
  drum: v => playTones([{ freq: 120, to: 60, dur: 0.15, type: 'square', gain: v * 0.5 }, { freq: 100, to: 50, dur: 0.12, type: 'square', gain: v * 0.5, delay: 0.2 }]),
  piano: v => playTones([{ freq: 523, dur: 0.25, gain: v * 0.3 }, { freq: 659, dur: 0.25, gain: v * 0.3, delay: 0.15 }, { freq: 784, dur: 0.3, gain: v * 0.3, delay: 0.3 }]),
  clack: v => playTones([{ freq: 800, dur: 0.05, type: 'square', gain: v * 0.35 }, { freq: 700, dur: 0.05, type: 'square', gain: v * 0.3, delay: 0.1 }]),
  // musim
  sun: v => playTones([{ freq: 1046, dur: 0.3, gain: v * 0.3 }, { freq: 1318, dur: 0.4, gain: v * 0.3, delay: 0.15 }, { freq: 1568, dur: 0.5, gain: v * 0.25, delay: 0.3 }]),
  wind: v => playTones([{ freq: 300, to: 500, dur: 0.8, type: 'triangle', gain: v * 0.2, vibrato: 3 }, { freq: 280, to: 460, dur: 0.7, type: 'triangle', gain: v * 0.15, delay: 0.5, vibrato: 4 }]),
  // bunyi khas sisa hewan (pengganti "soft" generik)
  thump: v => playTones([{ freq: 140, to: 80, dur: 0.12, type: 'square', gain: v * 0.5 }, { freq: 140, to: 80, dur: 0.12, type: 'square', gain: v * 0.4, delay: 0.3 }]),          // kelinci: hentakan kaki
  hum: v => playTones([{ freq: 180, to: 220, dur: 0.5, type: 'triangle', gain: v * 0.3, vibrato: 4 }, { freq: 200, to: 240, dur: 0.4, type: 'triangle', gain: v * 0.25, delay: 0.55, vibrato: 4 }]), // jerapah/koala: dengung rendah
  squeal: v => playTones([{ freq: 900, to: 1400, dur: 0.18, type: 'square', gain: v * 0.3, vibrato: 12 }, { freq: 800, to: 1200, dur: 0.2, type: 'square', gain: v * 0.25, delay: 0.25, vibrato: 12 }]), // rubah/babi laut
  grunt: v => playTones([{ freq: 200, to: 120, dur: 0.16, type: 'square', gain: v * 0.45 }, { freq: 180, to: 110, dur: 0.16, type: 'square', gain: v * 0.4, delay: 0.24 }]),      // babi/rakun: dengkur
  drum2: v => playTones([{ freq: 120, to: 60, dur: 0.2, type: 'square', gain: v * 0.55 }, { freq: 100, to: 55, dur: 0.18, type: 'square', gain: v * 0.45, delay: 0.3 }]),        // gorilla: ketuk dada
  swish: v => playTones([{ freq: 700, to: 200, dur: 0.4, type: 'triangle', gain: v * 0.18, vibrato: 3 }, { freq: 600, to: 180, dur: 0.35, type: 'triangle', gain: v * 0.15, delay: 0.45, vibrato: 3 }]), // ular/ikan: desau air
  gobble: v => playTones([{ freq: 480, to: 300, dur: 0.1, type: 'square', gain: v * 0.4, vibrato: 30 }, { freq: 500, to: 320, dur: 0.1, type: 'square', gain: v * 0.4, delay: 0.14, vibrato: 30 }, { freq: 460, to: 280, dur: 0.16, type: 'square', gain: v * 0.35, delay: 0.3, vibrato: 30 }]), // ayam turki: gluk gluk
  pant: v => playTones([{ freq: 320, to: 260, dur: 0.1, type: 'square', gain: v * 0.3 }, { freq: 340, to: 270, dur: 0.1, type: 'square', gain: v * 0.3, delay: 0.16 }, { freq: 320, to: 250, dur: 0.12, type: 'square', gain: v * 0.28, delay: 0.34 }]), // cheetah/anjing: napas cepat
  squawk: v => playTones([{ freq: 1000, to: 500, dur: 0.2, type: 'square', gain: v * 0.35, vibrato: 20 }, { freq: 900, to: 450, dur: 0.24, type: 'square', gain: v * 0.3, delay: 0.26, vibrato: 20 }]), // beo: jerit
  click: v => playTones([{ freq: 1500, dur: 0.04, type: 'square', gain: v * 0.3 }, { freq: 1500, dur: 0.04, type: 'square', gain: v * 0.3, delay: 0.09 }, { freq: 1500, dur: 0.04, type: 'square', gain: v * 0.3, delay: 0.2 }]), // lumba/dolphin: klik ekolokasi
}

export function playSfx(name: string, volume: number) {
  stopSfx()
  const fn = SFX_LIB[name]
  if (!fn) return
  const handle = fn(Math.max(0.02, Math.min(1, volume)))
  sfxNodes = { stop: () => { handle(); stopSfx() } }
}

export function stopAllSfx() { stopSfx() }

/* ---------------- Music: lembut, loop sederhana ---------------- */
let musicTimer: number | null = null
let musicGain: GainNode | null = null

export function startMusic(volume: number) {
  stopMusic()
  const ac = getCtx()
  musicGain = ac.createGain()
  musicGain.gain.value = volume
  musicGain.connect(ac.destination)
  const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0]
  let i = 0
  const tick = () => {
    if (!musicGain) return
    const t = ac.currentTime
    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = notes[i % notes.length]
    const g = ac.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(1, t + 0.05)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7)
    osc.connect(g); g.connect(musicGain)
    osc.start(t); osc.stop(t + 0.75)
    i++
  }
  tick()
  musicTimer = window.setInterval(tick, 750)
}

export function stopMusic() {
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null }
  if (musicGain) { try { musicGain.disconnect() } catch { /* */ } musicGain = null }
}

/* ---------------- Narration: Web Speech API ---------------- */
let currentUtter: SpeechSynthesisUtterance | null = null

export function speechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function stopNarration() {
  currentUtter = null
  if (speechAvailable()) window.speechSynthesis.cancel()
}

function pickVoice(lang: 'id' | 'en'): SpeechSynthesisVoice | null {
  if (!speechAvailable()) return null
  const voices = window.speechSynthesis.getVoices()
  // Suara narator perempuan lembut: prioritaskan voice perempuan yang diketahui.
  const FEMALE = ['damayanti', 'gadis', 'female', 'wanita', 'zira', 'samantha', 'aria', 'jenny', 'google us english', 'google uk english female', 'karen', 'moira', 'tessa', 'fiona', 'serena', 'nicky', 'eva', 'susan', 'catherine', 'libby', 'sonia', 'natasha', 'clara', 'elsa', 'ida', 'paulina', 'halina', 'laura', 'salli', 'kimberly', 'joanna', 'kendra', 'ivy', 'mia', 'lupe', 'penelope', 'lucia', 'isle', 'olivia', 'amy', 'emma', 'bianca', 'veena', 'rishi', 'marlene', 'vicki', 'anna', 'ellen', 'sara', 'katja', 'maja', 'yelda', 'milena']
  const isFemale = (v: SpeechSynthesisVoice) => FEMALE.some(n => v.name.toLowerCase().includes(n))
  const pool = lang === 'en'
    ? voices.filter(v => v.lang.toLowerCase().startsWith('en'))
    : voices.filter(v => v.lang.toLowerCase().startsWith('id'))
  const female = pool.find(isFemale)
  if (female) return female
  // Tidak ada perempuan untuk bahasa ini: untuk Indonesia, lebih baik pakai
  // suara perempuan Inggris (lembut) daripada suara laki-laki Indonesia.
  if (lang === 'id') {
    const enFemale = voices.filter(v => v.lang.toLowerCase().startsWith('en')).find(isFemale)
    if (enFemale) return enFemale
  }
  if (pool.length) return lang === 'en' ? (pool.find(v => v.lang === 'en-US') ?? pool[0]) : (pool.find(v => v.lang === 'id-ID') ?? pool[0])
  // tidak ada suara bahasa itu — pakai suara perempuan apa pun agar tetap lembut
  return voices.find(isFemale) ?? voices[0] ?? null
}

export interface NarrationHandle { onend?: () => void }

export function speak(text: string, settings: Settings, handle: NarrationHandle = {}) {
  if (!speechAvailable() || settings.muted) {
    // fallback: tanpa TTS, tampilkan teks (sudah ditampilkan UI) lalu lanjut
    const t = window.setTimeout(() => handle.onend?.(), 1200)
    ;(speak as unknown as { _t?: number })._t = t
    return
  }
  const lang = settings.lang ?? 'id'
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice(lang)
  if (v) u.voice = v
  u.lang = v?.lang ?? (lang === 'en' ? 'en-US' : 'id-ID')
  u.rate = settings.rate
  // Andika (Indonesia) satu-satunya suara lokal dan berjenis kelamin laki.
  // Turunkan pitch ke 1.05 agar terdengar lebih lembut dan tidak kaku.
  // Zira (perempuan Inggris) akan dipakai otomatis jika browser mengeksposnya.
  u.pitch = 1.05
  u.volume = settings.narratorVol
  u.onend = () => { if (currentUtter === u) { currentUtter = null; handle.onend?.() } }
  u.onerror = () => { if (currentUtter === u) { currentUtter = null; handle.onend?.() } }
  currentUtter = u
  window.speechSynthesis.speak(u)
}

export function primeAudio() { getCtx() }
