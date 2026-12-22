import { HashRouter, Route, Routes, Navigate } from 'react-router-dom'
import { StoreProvider } from './hooks/useStore'
import { Home } from './pages/Home'
import { CategoryPage, OrgansPage } from './pages/CategoryPage'
import { BodyPage } from './pages/BodyPage'
import { GamesPage, FindPictureGame, SoundGame, BodyGame, LetterGame, NumberGame } from './pages/Games'
import { StarsPage } from './pages/Stars'
import { ParentSettingsPage } from './pages/ParentSettings'

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kategori/:cat" element={<CategoryPage />} />
          <Route path="/tubuh" element={<BodyPage />} />
          <Route path="/organ" element={<OrgansPage />} />
          <Route path="/bermain" element={<GamesPage />} />
          <Route path="/bermain/cari-gambar" element={<FindPictureGame />} />
          <Route path="/bermain/tebak-suara" element={<SoundGame />} />
          <Route path="/bermain/tebak-huruf" element={<LetterGame />} />
          <Route path="/bermain/tebak-angka" element={<NumberGame />} />
          <Route path="/bermain/cari-bagian" element={<BodyGame />} />
          <Route path="/bintangku" element={<StarsPage />} />
          <Route path="/orangtua" element={<ParentSettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </StoreProvider>
  )
}
