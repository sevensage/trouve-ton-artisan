import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ArtisanDetail from './pages/ArtisanDetail'
import NotFound from './pages/NotFound'
import Header from './components/Header'
import CategoryPage from './pages/CategoryPage'
import Footer from './components/Footer'
import SearchPage from "./pages/SearchPage";

function App() {
  return (
<>
  <Header />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/categorie/:nom" element={<CategoryPage />} />
    <Route path="/artisan/:id" element={<ArtisanDetail />} />
    <Route path="/mentions-legales" element={<NotFound />} />
    <Route path="/donnees-personnelles" element={<NotFound />} />
    <Route path="/accessibilite" element={<NotFound />} />
    <Route path="/cookies" element={<NotFound />} />
    <Route path="*" element={<NotFound />} />
    <Route path="/search/:nom" element={<SearchPage />} />
  </Routes>
  <Footer />
</>
  )
}

export default App

