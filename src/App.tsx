import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import ClientPortalModal from './components/ClientPortalModal'
import { ThemeProvider } from './context/ThemeContext'
import HomePage from './pages/HomePage'
import TrackingPage from './pages/TrackingPage'
import BookingPage from './pages/BookingPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'

function ScrollHandler() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

function AppShell() {
  const { pathname } = useLocation()
  const [portalOpen, setPortalOpen] = useState(false)
  const hideChrome = pathname === '/signup' || pathname === '/login'

  useEffect(() => {
    if (hideChrome) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [hideChrome])

  return (
    <div>
      <ScrollHandler />
      {!hideChrome && <Navigation onOpenPortal={() => setPortalOpen(true)} />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tracking" element={<TrackingPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      {!hideChrome && <Footer />}
      <ClientPortalModal open={portalOpen} onClose={() => setPortalOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  )
}
