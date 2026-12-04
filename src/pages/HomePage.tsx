import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Lock, ArrowRight, CheckCircle2 } from 'lucide-react'
import Navigation, { type TrackingTab } from '../components/Navigation'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServicesSection, { type ShippingMethodId } from '../components/ServicesSection'
import ProcessSection from '../components/ProcessSection'
import WhyChooseSection from '../components/WhyChooseSection'
import TrackingSection from '../components/TrackingSection'
import BookingSection from '../components/BookingSection'
import GallerySection from '../components/GallerySection'
import TestimonialsSection from '../components/TestimonialsSection'
import FaqSection from '../components/FaqSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

export default function HomePage() {
  const [trackingTab, setTrackingTab] = useState<TrackingTab>('export')
  const [bookingMethod, setBookingMethod] = useState<ShippingMethodId>('air')
  const [portalOpen, setPortalOpen] = useState(false)
  const [portalSent, setPortalSent] = useState(false)
  const [portalEmail, setPortalEmail] = useState('')

  useEffect(() => {
    if (!portalOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPortalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [portalOpen])

  return (
    <main className="relative bg-[#121117]">
      <Navigation
        onSelectTrackTab={setTrackingTab}
        onOpenPortal={() => {
          setPortalSent(false)
          setPortalOpen(true)
        }}
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection onSelectMethod={setBookingMethod} />
      <ProcessSection />
      <WhyChooseSection />
      <TrackingSection selectedTab={trackingTab} onTabChange={setTrackingTab} />
      <BookingSection preselectedMethod={bookingMethod} />
      <GallerySection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <Footer />

      <AnimatePresence>
        {portalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPortalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/80" />
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-md w-full surface rounded-3xl p-7"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center">
                    <Lock size={14} className="text-[#F59E0B]" />
                  </div>
                  <span className="font-heading font-bold text-white text-base">
                    MOG Client Portal
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close portal dialog"
                  onClick={() => setPortalOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#24222D] hover:bg-[#312E3D] flex items-center justify-center text-white/75 hover:text-white"
                >
                  <X size={15} />
                </button>
              </div>

              {portalSent ? (
                <div className="text-center py-4">
                  <div className="w-12 h-12 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={24} className="text-[#F59E0B]" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">
                    Magic Access Link Requested
                  </h3>
                  <p className="font-body text-white/55 text-sm leading-relaxed mb-6">
                    If an account exists for <strong className="text-white">{portalEmail}</strong>, our team will verify and send your portal access link. Need immediate tracking?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPortalOpen(false)
                      document.querySelector('#tracking')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="btn btn-primary w-full text-sm"
                  >
                    Go to Live Tracking <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={e => {
                    e.preventDefault()
                    setPortalSent(true)
                  }}
                  className="flex flex-col gap-4"
                >
                  <p className="font-body text-white/55 text-sm leading-relaxed">
                    Sign in with your business email to view active airway bills, invoices, and recurring pickup schedules.
                  </p>
                  <div>
                    <label className="font-body text-white/60 text-xs mb-1.5 block">
                      Work Email <span className="text-[#F59E0B]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={portalEmail}
                      onChange={e => setPortalEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-[#121117] border border-white/[0.09] rounded-xl px-4 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-full text-sm py-3">
                    Request Sign-In Link <ArrowRight size={14} />
                  </button>
                  <div className="pt-2 border-t border-white/[0.08] text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setPortalOpen(false)
                        document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="font-body text-xs text-white/50 hover:text-[#FACC15] transition-colors"
                    >
                      New customer? Book a shipment to open an account →
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
