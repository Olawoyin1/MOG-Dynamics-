import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, ArrowUpRight, X } from 'lucide-react'

const cols: Record<string, { label: string; target: string }[]> = {
  Services: [
    { label: 'Packaging & Storage', target: '#services' },
    { label: 'Cargo & Dispatch',    target: '#services' },
    { label: 'Worldwide Transport', target: '#services' },
    { label: 'Air Freight',         target: '#services' },
    { label: 'Sea Freight',         target: '#services' },
    { label: 'Local Delivery',      target: '#services' },
  ],
  Company: [
    { label: 'About Us',           target: '#about' },
    { label: 'Operations Gallery', target: '/gallery' },
    { label: 'Partner Carriers',   target: '#services' },
    { label: 'Contact Desk',       target: '#contact' },
  ],
  Support: [
    { label: 'Track Shipment',   target: '/tracking' },
    { label: 'Cargo Booking',    target: '/booking' },
    { label: 'Register Account', target: '/signup' },
    { label: 'Sign In',          target: '/login' },
    { label: 'FAQ',              target: '#faq' },
    { label: 'Get a Quote',      target: '#contact' },
  ],
}

const legalDocs: Record<string, string> = {
  'Privacy Policy':
    'MOG Dynamics Logistics Ltd collects only the sender, receiver, and shipment metadata needed to process bookings, clear customs, and provide live shipment tracking. We never sell client contact data to third parties.',
  'Terms of Service':
    'All air, sea, and road freight bookings are subject to standard international carriage conventions, accurate cargo weight/dimension declarations, and applicable customs regulations at origin and destination.',
  'Cookie Policy':
    'We use strictly minimal local browser preferences to keep navigation smooth and remember your active shipment tracking tab. No invasive third-party advertising trackers are used on this site.',
}

export default function Footer() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [legalTitle, setLegalTitle] = useState<string | null>(null)

  const handleLink = (target: string) => {
    if (target.startsWith('/')) {
      navigate(target)
      return
    }
    if (pathname !== '/') {
      navigate(`/${target}`)
      return
    }
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <footer className="bg-[#121117] border-t border-white/[0.08] overflow-hidden">
        <div className="container-wide pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
            <div className="lg:col-span-5">
              <div className="mb-5">
                <img
                  src="/Images/logo.png"
                  alt="MOG Dynamics"
                  className="h-10 w-auto brightness-0 invert"
                />
              </div>

              <p className="font-body text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
                Your trusted partner for import, export, and local logistics — connecting businesses and individuals from Lagos to destinations worldwide.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="https://maps.google.com/?q=4+Kolawole+Odunsi+Ikeja+Lagos+Nigeria"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 font-body text-white/50 hover:text-white text-sm transition-colors"
                >
                  <MapPin size={14} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  <span>4, Kolawole Odunsi, Off Unity Road, Ikeja, Lagos, Nigeria</span>
                </a>
                <a
                  href="tel:+2348039157772"
                  className="flex items-center gap-2.5 font-body text-white/50 hover:text-white text-sm transition-colors"
                >
                  <Phone size={14} className="text-[#F59E0B] flex-shrink-0" />
                  <span>+234 803 915 7772</span>
                </a>
                <a
                  href="mailto:info@mogdynamics.com"
                  className="flex items-center gap-2.5 font-body text-white/50 hover:text-white text-sm transition-colors"
                >
                  <Mail size={14} className="text-[#F59E0B] flex-shrink-0" />
                  <span>info@mogdynamics.com</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {Object.entries(cols).map(([title, links]) => (
                <div key={title}>
                  <div className="font-heading font-semibold text-white text-sm mb-4">
                    {title}
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {links.map(link => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => handleLink(link.target)}
                          className="font-body text-white/50 hover:text-white text-sm transition-colors flex items-center gap-1 group text-left"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight
                            size={11}
                            className="opacity-0 group-hover:opacity-100 text-[#F59E0B] transition-opacity"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
            <p className="font-body text-white/40 text-xs sm:text-sm text-center md:text-left">
              © 2026 MOG Dynamics Logistics Ltd. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              {Object.keys(legalDocs).map(l => (
                <button
                  type="button"
                  key={l}
                  onClick={() => setLegalTitle(l)}
                  className="font-body text-white/40 hover:text-white/80 text-xs sm:text-sm transition-colors"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {legalTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalTitle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/80" />
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-md w-full surface rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg text-white">{legalTitle}</h3>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setLegalTitle(null)}
                  className="w-8 h-8 rounded-full bg-[#24222D] hover:bg-[#312E3D] flex items-center justify-center text-white/75 hover:text-white"
                >
                  <X size={15} />
                </button>
              </div>
              <p className="font-body text-white/60 text-sm leading-relaxed mb-6">
                {legalDocs[legalTitle]}
              </p>
              <button
                type="button"
                onClick={() => setLegalTitle(null)}
                className="btn btn-primary text-xs px-5 py-2.5"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
