export type Lang = 'id' | 'en'

/* Warna kartu alfabet (berotasi per huruf) */
export const PASTEL_LETTER = ['#FFE08A', '#FFD6E7', '#D6F2FF', '#E2F4D9', '#EDE4F7', '#FFE4B5', '#DCEFFF', '#FFF3C4', '#FFDCD6', '#E4F5E0', '#F3E6FF', '#FFE0D1', '#D9F2C8', '#FFC9D6', '#E0F4FF', '#FFF0D4', '#E8F4D9', '#FFE8C7', '#C9E8F7', '#F7EAD2', '#E4E9F2', '#FFD9E5', '#E2F4E9', '#FFF8E7', '#D6F2E4', '#F2E4FF']

/* Warna kartu angka */
export const NUMBER_COLORS = ['#FFD6E7', '#D6F2FF', '#FFF3C4', '#E2F4D9', '#EDE4F7', '#FFE4B5', '#DCEFFF', '#FFDCD6', '#E4F5E0', '#F3E6FF', '#FFE0D1', '#D9F2C8', '#FFE8C7', '#E0F4FF', '#FFF0D4', '#FFC9D6', '#D6F2E4', '#FFF8E7', '#E4E4F7', '#FFE8D9']

export type CategoryId = 'animals' | 'vegetables' | 'transport' | 'body' | 'organs' | 'alphabet' | 'numbers' | 'colors' | 'objects' | 'seasons' | 'countries'

export interface LearningItem {
  id: string
  name: string
  category: CategoryId
  narration: string
  color: string
  sfx?: string
  fact?: string
  group?: 'darat' | 'udara' | 'air'
  /** untuk kategori alphabet: huruf besar, contoh kata, emoji */
  letter?: string
  word?: string
  emoji?: string
  /** untuk kategori numbers */
  value?: number
  /** kalimat bahasa Inggris (jika ada) */
  enSay?: string
}

export interface Settings {
  narratorVol: number
  sfxVol: number
  rate: number
  music: boolean
  muted: boolean
  /** bahasa antarmuka: Indonesia (default) atau Inggris */
  lang?: 'id' | 'en'
}
