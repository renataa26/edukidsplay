import { useParams, Navigate, Link } from 'react-router-dom'
import { NavigationHeader } from '../components/NavigationHeader'
import { LearningCard } from '../components/LearningCard'
import { Photo } from '../components/Photo'
import { EmojiArt, LetterArt, NumberArt } from '../components/EmojiArt'
import { AnimalArt, VegetableArt, VehicleArt, OrganArt, CategoryArt } from '../art/Illustrations'
import { ANIMALS, VEGETABLES, TRANSPORT, TRANSPORT_GROUPS, ORGANS, CATEGORIES, ALPHABET, NUMBERS, COLORS, OBJECTS, SEASONS, COUNTRIES, itemName, animalGroup, ANIMAL_GROUPS } from '../data/content'
import type { LearningItem } from '../types'
import { useStore } from '../hooks/useStore'

export function CategoryPage() {
  const { cat } = useParams()
  const { settings } = useStore()
  const lang = settings.lang ?? 'id'
  const tr = (idText: string, enText: string) => (lang === 'en' ? enText : idText)

  if (cat === 'animals') return <AnimalsPage />
  if (cat === 'vegetables') return <ListPage title={tr('Mengenal Sayuran', 'Learn Vegetables')} hint={tr('Tekan gambar untuk mendengar!', 'Tap a picture to hear it!')} items={VEGETABLES} art={id => <Photo category="vegetables" id={id} alt={VEGETABLES.find(a => a.id === id)?.name ?? id} fallback={<VegetableArt id={id} />} />} />
  if (cat === 'transport') return <TransportPage />
  if (cat === 'body') return <Navigate to="/tubuh" replace />
  if (cat === 'alphabet') return <ListPage title={tr('Mengenal Alphabet', 'Learn the Alphabet')} hint={tr('Tekan huruf untuk mendengar!', 'Tap a letter to hear it!')} items={ALPHABET} art={id => { const it = ALPHABET.find(a => a.id === id)!; return <LetterArt letter={it.letter ?? it.name} /> }} />
  if (cat === 'numbers') return <ListPage title={tr('Mengenal Angka', 'Learn Numbers')} hint={tr('Tekan angka untuk mendengar!', 'Tap a number to hear it!')} items={NUMBERS} art={id => { const it = NUMBERS.find(a => a.id === id)!; return <NumberArt value={it.value ?? 1} /> }} />
  if (cat === 'colors') return <ListPage title={tr('Mengenal Warna', 'Learn Colors')} hint={tr('Tekan warna untuk mendengar!', 'Tap a color to hear it!')} items={COLORS} art={id => { const it = COLORS.find(a => a.id === id)!; return <div className="w-full h-full rounded-[20px]" style={{ background: it.color, border: '4px solid rgba(52,67,90,0.15)' }} /> }} />
  if (cat === 'seasons') return <ListPage title={tr('Mengenal Musim', 'Learn Seasons')} hint={tr('Tekan musim untuk mendengar!', 'Tap a season to hear it!')} items={SEASONS} art={id => <Photo category="seasons" id={id} alt={SEASONS.find(a => a.id === id)?.name ?? id} fallback={<EmojiArt emoji="🌦️" label={SEASONS.find(a => a.id === id)?.name} />} />} />
  if (cat === 'objects') return <ListPage title={tr('Mengenal Barang', 'Learn Objects')} hint={tr('Tekan barang untuk mendengar!', 'Tap an object to hear it!')} items={OBJECTS} art={id => <Photo category="objects" id={id} alt={OBJECTS.find(a => a.id === id)?.name ?? id} fallback={<CategoryArt id="objects" />} />} />
  if (cat === 'countries') return <ListPage title={tr('Mengenal Negara', 'Learn Countries')} hint={tr('Tekan negara untuk mendengar!', 'Tap a country to hear it!')} items={COUNTRIES} art={id => <Photo category="countries" id={id} alt={COUNTRIES.find(a => a.id === id)?.name ?? id} fallback={<EmojiArt emoji="🌍" label={COUNTRIES.find(a => a.id === id)?.name} />} />} />
  const known = CATEGORIES.find(c => c.id === cat)
  return known ? null : <Navigate to="/" replace />
}

function ListPage({ title, hint, items, art, compact }: { title: string; hint: string; items: LearningItem[]; art: (id: string) => React.ReactNode; compact?: boolean }) {
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title={title} />
      <main className="max-w-5xl mx-auto px-4">
        <p className="text-center text-base sm:text-lg opacity-75 mb-4">{hint}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {items.map(it => (
            <div key={it.id} className="fade-in"><LearningCard item={it} art={art(it.id)} compact={compact} /></div>
          ))}
        </div>
      </main>
    </div>
  )
}

function TransportPage() {
  const { settings } = useStore()
  const lang = settings.lang ?? 'id'
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title={lang === 'en' ? 'Learn Transportation' : 'Mengenal Transportasi'} />
      <main className="max-w-5xl mx-auto px-4">
        {TRANSPORT_GROUPS.map(g => (
          <section key={g.id} className="mb-7">
            <h2 className="text-xl sm:text-2xl font-extrabold mb-3 flex items-center gap-2">{g.icon} {lang === 'en' ? (GROUP_EN[g.id] ?? g.title) : g.title}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {TRANSPORT.filter(t => (t as LearningItem & { group: string }).group === g.id).map(it => (
                <div key={it.id} className="fade-in"><LearningCard item={it} art={<Photo category="transport" id={it.id} alt={itemName(it, lang)} fallback={<VehicleArt id={it.id} />} />} /></div>
              ))}
            </div>
          </section>
        ))}
        <div className="text-center"><Link to="/tubuh" className="text-base underline opacity-70">{lang === 'en' ? 'Continue to the Human Body' : 'Lanjut ke Tubuh Manusia'}</Link></div>
      </main>
    </div>
  )
}

const GROUP_EN: Record<string, string> = { darat: 'Land Transport', udara: 'Air Transport', air: 'Water Transport' }

function AnimalsPage() {
  const { settings } = useStore()
  const lang = settings.lang ?? 'id'
  return (
    <div className="min-h-full pb-10">
      <NavigationHeader title={lang === 'en' ? 'Learn Animals' : 'Mengenal Hewan'} />
      <main className="max-w-5xl mx-auto px-4">
        {ANIMAL_GROUPS.map(g => (
          <section key={g.id} className="mb-7">
            <h2 className="text-xl sm:text-2xl font-extrabold mb-3 flex items-center gap-2">{g.icon} {lang === 'en' ? g.titleEn : g.title}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {ANIMALS.filter(it => animalGroup(it) === g.id).map(it => (
                <div key={it.id} className="fade-in"><LearningCard item={it} art={<Photo category="animals" id={it.id} alt={itemName(it, lang)} fallback={<AnimalArt id={it.id} />} />} /></div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}

export function OrgansPage() {
  const { settings } = useStore()
  const lang = settings.lang ?? 'id'
  return <ListPage title={lang === 'en' ? 'Inner Organs' : 'Organ Dalam'} hint={lang === 'en' ? 'Organs inside our body' : 'Organ di dalam tubuh kita'} items={ORGANS} art={id => <Photo category="organs" id={id} alt={ORGANS.find(a => a.id === id)?.name ?? id} fallback={<OrganArt id={id} />} />} />
}
