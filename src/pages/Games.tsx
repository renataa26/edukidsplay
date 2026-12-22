import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { NavigationHeader } from '../components/NavigationHeader'
import { Photo } from '../components/Photo'
import { EmojiArt, LetterArt, NumberArt } from '../components/EmojiArt'
import { AnimalArt, VehicleArt, VegetableArt, BodyCharacter, CategoryArt } from '../art/Illustrations'
import { ANIMALS, BODY_PARTS, VEGETABLES, TRANSPORT, ALPHABET, NUMBERS, COLORS, OBJECTS, itemName } from '../data/content'
import type { LearningItem } from '../types'
import { useStore } from '../hooks/useStore'
import { speak, stopNarration, stopAllSfx, playSfx } from '../services/audio'
import { StarIcon } from '../art/Mascot'

type GameId = 'find' | 'sound' | 'body'

const POOL: LearningItem[] = [...ANIMALS, ...VEGETABLES, ...TRANSPORT, ...COLORS, ...OBJECTS]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function artFor(item: LearningItem) {
  if (item.category === 'animals') return <Photo category="animals" id={item.id} alt={item.name} fallback={<AnimalArt id={item.id} />} />
  if (item.category === 'vegetables') return <Photo category="vegetables" id={item.id} alt={item.name} fallback={<VegetableArt id={item.id} />} />
  if (item.category === 'transport') return <Photo category="transport" id={item.id} alt={item.name} fallback={<VehicleArt id={item.id} />} />
  if (item.category === 'alphabet') return <LetterArt letter={item.letter ?? item.name} />
  if (item.category === 'numbers') return <NumberArt value={item.value ?? 1} />
  if (item.category === 'colors') return <div className="w-full h-full rounded-[20px]" style={{ background: item.color, border: '4px solid rgba(52,67,90,0.15)' }} />
  if (item.category === 'seasons') return <Photo category="seasons" id={item.id} alt={item.name} fallback={<EmojiArt emoji="🌦️" label={item.name} />} />
  if (item.category === 'objects') return <Photo category="objects" id={item.id} alt={item.name} fallback={<CategoryArt id="objects" />} />
  return null
}

export function GamesPage() {
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title="Ayo Bermain" />
      <main className="max-w-3xl mx-auto px-4 grid gap-4 sm:grid-cols-1">
        <GameLink to="/bermain/cari-gambar" emoji="🔍" title="Cari Gambar" sub="Ayo cari gambar yang disebut!" color="#FFB5CC" />
        <GameLink to="/bermain/tebak-suara" emoji="👂" title="Tebak Suara" sub="Dengar suaranya, pilih gambarnya!" color="#6CCBFF" />
        <GameLink to="/bermain/tebak-huruf" emoji="🔤" title="Tebak Huruf" sub="Ayo cari huruf yang disebut!" color="#FFE08A" />
        <GameLink to="/bermain/tebak-angka" emoji="🔢" title="Tebak Angka" sub="Ayo cari angka yang disebut!" color="#A8D8E8" />
        <GameLink to="/bermain/cari-bagian" emoji="🧒" title="Cari Bagian Tubuh" sub="Mana mata? Ayo tunjuk!" color="#A8E6A3" />
      </main>
    </div>
  )
}

function GameLink({ to, emoji, title, sub, color }: { to: string; emoji: string; title: string; sub: string; color: string }) {
  return (
    <Link to={to} className="card-press flex items-center gap-4 rounded-[32px] p-5 shadow-[0_8px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none" style={{ background: color }}>
      <span className="text-5xl">{emoji}</span>
      <span><span className="block text-2xl font-black">{title}</span><span className="block text-base opacity-80">{sub}</span></span>
    </Link>
  )
}

export function FindPictureGame() {
  const { settings, recordCorrect, recordAttempt } = useStore()
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [status, setStatus] = useState<'ask' | 'right' | 'wrong'>('ask')
  const { target, choices } = useMemo(() => {
    const t = POOL[Math.floor(Math.random() * POOL.length)]
    const others = shuffle(POOL.filter(p => p.id !== t.id)).slice(0, 2)
    return { target: t, choices: shuffle([t, ...others]) }
  }, [round])

  const ask = useCallback(() => {
    stopNarration(); stopAllSfx()
    if (!settings.muted) speak(`Ayo cari ${target.name}!`, settings)
  }, [target, settings])

  useEffect(() => { setStatus('ask'); setPicked(null); const t = window.setTimeout(ask, 350); return () => window.clearTimeout(t) }, [ask])

  const choose = (it: LearningItem) => {
    if (status === 'right') return
    setPicked(it.id)
    stopNarration(); stopAllSfx()
    if (it.id === target.id) {
      setStatus('right'); recordCorrect()
      if (!settings.muted) { playSfx('ding', settings.sfxVol); speak(`Hebat! Ini ${target.name}!`, settings) }
      window.setTimeout(() => setRound(r => r + 1), 2200)
    } else {
      setStatus('wrong'); recordAttempt()
      if (!settings.muted) { playSfx('soft', settings.sfxVol * 0.6); speak('Ayo coba lagi.', settings) }
      window.setTimeout(() => setStatus('ask'), 1400)
    }
  }

  return (
    <QuizShell title="Cari Gambar" onAsk={ask} status={status}>
      <div className="text-center text-2xl sm:text-3xl font-black mb-2">Ayo cari {target.name}!</div>
      <div className="text-center text-xl min-h-[2rem] font-extrabold" style={{ color: status === 'right' ? '#3F9E4C' : '#E08A3C' }}>
        {status === 'right' ? 'Hebat! Benar sekali!' : status === 'wrong' ? 'Ayo coba lagi.' : ''}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-3">
        {choices.map(c => (
          <button key={c.id} onClick={() => choose(c)} disabled={status === 'right'}
            className={`card-press rounded-[28px] p-3 sm:p-5 shadow-[0_6px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none ${status === 'right' && c.id === target.id ? 'ring-4 ring-sunny' : ''} ${status === 'wrong' && picked === c.id ? 'wiggle opacity-70' : ''}`}
            style={{ background: c.color }}>
            <div className="mx-auto h-20 w-20 sm:h-32 sm:w-32">{artFor(c)}</div>
            <div className="text-base sm:text-xl font-extrabold text-center mt-1">{c.name}</div>
          </button>
        ))}
      </div>
    </QuizShell>
  )
}

export function SoundGame() {
  const { settings, recordCorrect, recordAttempt } = useStore()
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [status, setStatus] = useState<'ask' | 'right' | 'wrong'>('ask')
  const { target, choices } = useMemo(() => {
    const t = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
    const others = shuffle(ANIMALS.filter(p => p.id !== t.id)).slice(0, 2)
    return { target: t, choices: shuffle([t, ...others]) }
  }, [round])

  const ask = useCallback(() => {
    stopNarration(); stopAllSfx()
    if (settings.muted) return
    playSfx(target.sfx!, settings.sfxVol)
    window.setTimeout(() => {
      if (settings.muted) return
      speak('Suara hewan apa ini?', settings)
    }, 1100)
  }, [target, settings])

  useEffect(() => { setStatus('ask'); setPicked(null); const t = window.setTimeout(ask, 350); return () => window.clearTimeout(t) }, [ask])

  const choose = (it: LearningItem) => {
    if (status === 'right') return
    setPicked(it.id)
    stopNarration(); stopAllSfx()
    if (it.id === target.id) {
      setStatus('right'); recordCorrect()
      if (!settings.muted) { playSfx('ding', settings.sfxVol); speak(`Hebat! Ini ${target.name}!`, settings) }
      window.setTimeout(() => setRound(r => r + 1), 2200)
    } else {
      setStatus('wrong'); recordAttempt()
      if (!settings.muted) { playSfx('soft', settings.sfxVol * 0.6); speak('Ayo coba lagi.', settings) }
      window.setTimeout(() => setStatus('ask'), 1400)
    }
  }

  return (
    <QuizShell title="Tebak Suara" onAsk={ask} status={status}>
      <div className="text-center text-2xl sm:text-3xl font-black">Suara hewan apa ini?</div>
      <div className="text-center text-xl min-h-[2rem] font-extrabold" style={{ color: status === 'right' ? '#3F9E4C' : '#E08A3C' }}>
        {status === 'right' ? 'Hebat! Benar sekali!' : status === 'wrong' ? 'Ayo coba lagi.' : ''}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-3">
        {choices.map(c => (
          <button key={c.id} onClick={() => choose(c)} disabled={status === 'right'}
            className={`card-press rounded-[28px] p-3 sm:p-5 shadow-[0_6px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none ${status === 'right' && c.id === target.id ? 'ring-4 ring-sunny' : ''} ${status === 'wrong' && picked === c.id ? 'wiggle opacity-70' : ''}`}
            style={{ background: c.color }}>
            <div className="mx-auto h-20 w-20 sm:h-32 sm:w-32"><Photo category="animals" id={c.id} alt={c.name} fallback={<AnimalArt id={c.id} />} /></div>
            <div className="text-base sm:text-xl font-extrabold text-center mt-1">{c.name}</div>
          </button>
        ))}
      </div>
    </QuizShell>
  )
}

export function BodyGame() {
  const { settings, recordCorrect, recordAttempt } = useStore()
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [status, setStatus] = useState<'ask' | 'right' | 'wrong'>('ask')
  const target = useMemo(() => BODY_PARTS[Math.floor(Math.random() * BODY_PARTS.length)], [round])

  const ask = useCallback(() => {
    stopNarration(); stopAllSfx()
    if (!settings.muted) speak(`Mana ${target.name}?`, settings)
  }, [target, settings])

  useEffect(() => { setStatus('ask'); setPicked(null); const t = window.setTimeout(ask, 350); return () => window.clearTimeout(t) }, [ask])

  const choose = (id: string) => {
    if (status === 'right') return
    setPicked(id)
    stopNarration(); stopAllSfx()
    if (id === target.id) {
      setStatus('right'); recordCorrect()
      if (!settings.muted) { playSfx('ding', settings.sfxVol); speak(`Hebat! Ini ${target.name}!`, settings) }
      window.setTimeout(() => setRound(r => r + 1), 2200)
    } else {
      setStatus('wrong'); recordAttempt()
      if (!settings.muted) { playSfx('soft', settings.sfxVol * 0.6); speak('Ayo coba lagi.', settings) }
      window.setTimeout(() => setStatus('ask'), 1400)
    }
  }

  return (
    <QuizShell title="Cari Bagian Tubuh" onAsk={ask} status={status}>
      <div className="text-center text-2xl sm:text-3xl font-black">Mana {target.name}?</div>
      <div className="text-center text-xl min-h-[2rem] font-extrabold" style={{ color: status === 'right' ? '#3F9E4C' : '#E08A3C' }}>
        {status === 'right' ? 'Hebat! Benar sekali!' : status === 'wrong' ? 'Ayo coba lagi.' : ''}
      </div>
      <div className="mx-auto w-full max-w-[210px] aspect-[240/400] max-h-[58vh] mt-2">
        <BodyCharacter highlight={status === 'right' ? target.id : picked} onPick={choose} />
      </div>
    </QuizShell>
  )
}

export function LetterGame() {
  const { settings, recordCorrect, recordAttempt } = useStore()
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [status, setStatus] = useState<'ask' | 'right' | 'wrong'>('ask')
  const { target, choices } = useMemo(() => {
    const t = ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
    const others = shuffle(ALPHABET.filter(p => p.id !== t.id)).slice(0, 2)
    return { target: t, choices: shuffle([t, ...others]) }
  }, [round])

  const ask = useCallback(() => {
    stopNarration(); stopAllSfx()
    if (!settings.muted) speak(`Mana huruf ${target.letter}?`, settings)
  }, [target, settings])

  useEffect(() => { setStatus('ask'); setPicked(null); const t = window.setTimeout(ask, 350); return () => window.clearTimeout(t) }, [ask])

  const choose = (it: LearningItem) => {
    if (status === 'right') return
    setPicked(it.id)
    stopNarration(); stopAllSfx()
    if (it.id === target.id) {
      setStatus('right'); recordCorrect()
      if (!settings.muted) { playSfx('ding', settings.sfxVol); speak(`Hebat! Huruf ${target.letter}!`, settings) }
      window.setTimeout(() => setRound(r => r + 1), 2200)
    } else {
      setStatus('wrong'); recordAttempt()
      if (!settings.muted) { playSfx('soft', settings.sfxVol * 0.6); speak('Ayo coba lagi.', settings) }
      window.setTimeout(() => setStatus('ask'), 1400)
    }
  }

  return (
    <QuizShell title="Tebak Huruf" onAsk={ask} status={status}>
      <div className="text-center text-2xl sm:text-3xl font-black mb-2">Mana huruf {target.letter}?</div>
      <div className="text-center text-xl min-h-[2rem] font-extrabold" style={{ color: status === 'right' ? '#3F9E4C' : '#E08A3C' }}>
        {status === 'right' ? 'Hebat! Benar sekali!' : status === 'wrong' ? 'Ayo coba lagi.' : ''}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-3">
        {choices.map(c => (
          <button key={c.id} onClick={() => choose(c)} disabled={status === 'right'}
            className={`card-press rounded-[28px] p-3 sm:p-5 shadow-[0_6px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none ${status === 'right' && c.id === target.id ? 'ring-4 ring-sunny' : ''} ${status === 'wrong' && picked === c.id ? 'wiggle opacity-70' : ''}`}
            style={{ background: c.color }}>
            <div className="mx-auto h-20 w-20 sm:h-32 sm:w-32"><LetterArt letter={c.letter ?? c.name} /></div>
            <div className="text-base sm:text-xl font-extrabold text-center mt-1">{c.word}</div>
          </button>
        ))}
      </div>
    </QuizShell>
  )
}

export function NumberGame() {
  const { settings, recordCorrect, recordAttempt } = useStore()
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [status, setStatus] = useState<'ask' | 'right' | 'wrong'>('ask')
  const { target, choices } = useMemo(() => {
    const t = NUMBERS[Math.floor(Math.random() * NUMBERS.length)]
    const others = shuffle(NUMBERS.filter(p => p.id !== t.id)).slice(0, 2)
    return { target: t, choices: shuffle([t, ...others]) }
  }, [round])

  const ask = useCallback(() => {
    stopNarration(); stopAllSfx()
    if (!settings.muted) speak(`Mana angka ${target.value}?`, settings)
  }, [target, settings])

  useEffect(() => { setStatus('ask'); setPicked(null); const t = window.setTimeout(ask, 350); return () => window.clearTimeout(t) }, [ask])

  const choose = (it: LearningItem) => {
    if (status === 'right') return
    setPicked(it.id)
    stopNarration(); stopAllSfx()
    if (it.id === target.id) {
      setStatus('right'); recordCorrect()
      if (!settings.muted) { playSfx('ding', settings.sfxVol); speak(`Hebat! Angka ${target.value}!`, settings) }
      window.setTimeout(() => setRound(r => r + 1), 2200)
    } else {
      setStatus('wrong'); recordAttempt()
      if (!settings.muted) { playSfx('soft', settings.sfxVol * 0.6); speak('Ayo coba lagi.', settings) }
      window.setTimeout(() => setStatus('ask'), 1400)
    }
  }

  return (
    <QuizShell title="Tebak Angka" onAsk={ask} status={status}>
      <div className="text-center text-2xl sm:text-3xl font-black mb-2">Mana angka {target.value}?</div>
      <div className="text-center text-xl min-h-[2rem] font-extrabold" style={{ color: status === 'right' ? '#3F9E4C' : '#E08A3C' }}>
        {status === 'right' ? 'Hebat! Benar sekali!' : status === 'wrong' ? 'Ayo coba lagi.' : ''}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-3">
        {choices.map(c => (
          <button key={c.id} onClick={() => choose(c)} disabled={status === 'right'}
            className={`card-press rounded-[28px] p-3 sm:p-5 shadow-[0_6px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none ${status === 'right' && c.id === target.id ? 'ring-4 ring-sunny' : ''} ${status === 'wrong' && picked === c.id ? 'wiggle opacity-70' : ''}`}
            style={{ background: c.color }}>
            <div className="mx-auto h-20 w-20 sm:h-32 sm:w-32"><NumberArt value={c.value ?? 1} /></div>
            <div className="text-base sm:text-xl font-extrabold text-center mt-1">{itemName(c, settings.lang ?? 'id')}</div>
          </button>
        ))}
      </div>
    </QuizShell>
  )
}

function QuizShell({ title, children, onAsk, status }: { title: string; children: React.ReactNode; onAsk: () => void; status: string }) {
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title={title} />
      <main className="max-w-3xl mx-auto px-4">
        <div className="flex items-center justify-between mb-3">
          <Link to="/bermain" className="text-base underline opacity-70">Kembali ke permainan</Link>
          <button onClick={onAsk} className="rounded-full bg-white px-5 py-2.5 font-extrabold shadow-[0_4px_0_#E9DCC3] active:translate-y-0.5 active:shadow-none">
            🔊 Ulangi perintah
          </button>
        </div>
        <div className="rounded-[32px] bg-white/70 p-4 sm:p-6 shadow-[0_8px_0_rgba(52,67,90,0.08)]">
          {children}
        </div>
        <div className="flex items-center justify-center gap-2 mt-4 opacity-70">
          <StarIcon size={22} />
          <span className="text-base">{status === 'right' ? 'Bintang bertambah!' : 'Jawab benar dapat bintang'}</span>
        </div>
      </main>
    </div>
  )
}
