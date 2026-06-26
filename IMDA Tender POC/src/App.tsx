import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { DesignSwitcher } from './components/DesignSwitcher'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import Page from './pages/Page'
import { useFavicon } from './hooks/useFavicon'

// Remount Page when the slug changes so its loading state resets cleanly.
function PageRoute() {
  const { slug } = useParams()
  const s = slug ?? 'home'
  return <Page key={s} slug={s} />
}

function App() {
  useFavicon()
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<PageRoute />} />
            <Route path="/:slug" element={<PageRoute />} />
          </Routes>
        </main>
        <Footer />
        <DesignSwitcher />
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
