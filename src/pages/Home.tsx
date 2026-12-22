import { Link } from 'react-router-dom'
import { PlayCircle } from 'lucide-react'
import { NavigationHeader } from '../components/NavigationHeader'
import { CategoryCard } from '../components/CategoryCard'
import { Mascot, StarIcon } from '../art/Mascot'
import { CategoryArt } from '../art/Illustrations'
import { Photo } from '../components/Photo'
import { CATEGORIES, catTitle, catSubtitle } from '../data/content'
import { useStore } from '../hooks/useStore'

export function Home() {
  const { progress, settings } = useStore()
  const lang = settings.lang ?? 'id'
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader />
      <main className="max-w-5xl mx-auto px-4">
        <div className="relative text-center fade-in">
          <div className="flex justify-center"><div className="float"><Mascot size={150} /></div></div>
          <h1 className="text-3xl sm:text-4xl font-black mt-1">{lang === 'en' ? 'Hi! Let\'s learn together!' : 'Hai! Yuk Belajar Bersama!'}</h1>
          <p className="text-lg sm:text-xl opacity-80 mt-1">{lang === 'en' ? 'Pick a picture you want to learn' : 'Pilih gambar yang ingin dipelajari'}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          {CATEGORIES.map(c => (
            <CategoryCard key={c.id} to={`/kategori/${c.id}`} title={catTitle(c, lang)} subtitle={catSubtitle(c, lang)} color={c.color}
              art={c.id === 'animals' ? <Photo category="animals" id="cat" alt={c.title} fallback={<CategoryArt id={c.id} />} /> : c.id === 'vegetables' ? <Photo category="vegetables" id="carrot" alt={c.title} fallback={<CategoryArt id={c.id} />} /> : c.id === 'transport' ? <Photo category="transport" id="car" alt={c.title} fallback={<CategoryArt id={c.id} />} /> : <CategoryArt id={c.id} />} announce={catTitle(c, lang)} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <Link to="/bermain" className="card-press flex items-center justify-center gap-3 rounded-[32px] bg-sunny p-5 text-xl sm:text-2xl font-black shadow-[0_8px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none">
            <PlayCircle size={36} strokeWidth={3} /> {lang === 'en' ? 'Let\'s Play' : 'Ayo Bermain'}
          </Link>
          <Link to="/bintangku" className="card-press flex items-center justify-center gap-3 rounded-[32px] bg-white p-5 text-xl sm:text-2xl font-black shadow-[0_8px_0_rgba(52,67,90,0.12)] active:translate-y-1 active:shadow-none">
            <StarIcon size={34} /> {lang === 'en' ? 'My Stars' : 'Bintangku'} <span className="rounded-full bg-sunny px-3 py-0.5 text-lg">{progress.stars}</span>
          </Link>
        </div>
        <div className="text-center mt-6 text-base opacity-70">{lang === 'en' ? 'With your cheerful bear friend 🐻' : 'Ditemani Beruang yang Ceria 🐻'}</div>
      </main>
    </div>
  )
}
