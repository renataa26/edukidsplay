import { Link } from 'react-router-dom'
import { NavigationHeader } from '../components/NavigationHeader'
import { StarIcon, Sticker } from '../art/Mascot'
import { STICKERS, CATEGORIES, ALL_ITEMS } from '../data/content'
import { useStore, STARS_PER_STICKER } from '../hooks/useStore'

export function StarsPage() {
  const { progress, unlockedStickers } = useStore()
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title="Bintangku" />
      <main className="max-w-4xl mx-auto px-4">
        <div className="rounded-[32px] bg-sunny p-6 text-center shadow-[0_8px_0_rgba(52,67,90,0.12)]">
          <div className="flex items-center justify-center gap-3">
            <StarIcon size={56} />
            <span className="text-5xl font-black">{progress.stars}</span>
          </div>
          <div className="text-lg mt-1">bintang terkumpul</div>
          <div className="text-base opacity-75 mt-1">Setiap {STARS_PER_STICKER} bintang membuka 1 stiker baru</div>
        </div>

        <h2 className="text-2xl font-extrabold mt-6 mb-3">Stikerku</h2>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
          {STICKERS.map((s, i) => <Sticker key={s} id={s} locked={i >= unlockedStickers} size={72} />)}
        </div>

        <h2 className="text-2xl font-extrabold mt-6 mb-3">Yang Sudah Dipelajari</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map(c => {
            const learned = progress.learned[c.id]?.length ?? 0
            const total = ALL_ITEMS[c.id].length
            return (
              <div key={c.id} className="rounded-3xl bg-white/80 p-4 shadow-[0_4px_0_rgba(52,67,90,0.08)]">
                <div className="flex justify-between text-lg font-extrabold"><span>{c.title}</span><span>{learned}/{total}</span></div>
                <div className="h-4 rounded-full bg-black/10 mt-2 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(learned / total) * 100}%`, background: c.color }} /></div>
              </div>
            )
          })}
        </div>
        <div className="text-center mt-6"><Link to="/bermain" className="underline opacity-70">Ayo kumpulkan lebih banyak bintang!</Link></div>
      </main>
    </div>
  )
}
