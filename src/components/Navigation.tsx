import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export type TrackingTab = 'export' | 'import' | 'local'

interface NavLink {
  label: string
  href: string
  sub?: { label: string; tab: TrackingTab }[]
}

const links: NavLink[] = [
  { label: 'Services', href: '#services' },
  {
    label: 'Tracking',
    href: '/tracking',
    sub: [
      { label: 'Track Export', tab: 'export' },
      { label: 'Track Import', tab: 'import' },
      { label: 'Track Local',  tab: 'local' },
    ],
  },
  { label: 'Booking',  href: '/booking' },
  { label: 'About',    href: '#about' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'FAQ',      href: '#faq' },
  { label: 'Contact',  href: '/contact' },
]

interface NavigationProps {
  onOpenPortal?: () => void
}

export default function Navigation({ onOpenPortal }: NavigationProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState<string | null>(null)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (pathname !== '/') return
    const ids = ['home', ...links.filter(l => l.href.startsWith('#')).map(l => l.href.replace('#', ''))]
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return
    const obs = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (href: string, tab?: TrackingTab) => {
    setOpen(false)
    setDropdown(null)
    if (href.startsWith('/')) {
      navigate(tab ? `${href}?tab=${tab}` : href)
      return
    }
    if (pathname !== '/') {
      navigate(`/${href}`)
      return
    }
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#121117]/95 border-b border-white/[0.08]'
            : 'bg-[#121117]'
        }`}
      >
        <div className="container-wide h-20 flex items-center justify-between gap-6">
          {/* Left: Brand + Links (matching reference layout) */}
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => go('#home')}
              className="flex items-center flex-shrink-0"
              aria-label="MOG Dynamics Home"
            >
              <img
                src="/Images/logo.png"
                alt="MOG Dynamics"
                className="h-9 sm:h-10 w-auto brand-logo"
              />
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {links.map(link => {
                const isActive = link.href.startsWith('/')
                  ? pathname === link.href
                  : pathname === '/' && activeId === link.href.replace('#', '')
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => (link.sub ? setDropdown(link.label) : setDropdown(null))}
                    onMouseLeave={() => setDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => go(link.href)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-full font-body text-sm transition-colors ${
                        isActive
                          ? 'text-white bg-white/[0.07]'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.sub && (
                        <ChevronDown
                          size={12}
                          className={`transition-transform duration-200 ${
                            dropdown === link.label ? 'rotate-180 text-[#F59E0B]' : ''
                          }`}
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {link.sub && dropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.14 }}
                          className="absolute top-full left-0 pt-2 w-48"
                        >
                          <div className="bg-[#1A1922] border border-white/[0.09] rounded-2xl p-1.5">
                            {link.sub.map(s => (
                              <button
                                type="button"
                                key={s.label}
                                onClick={() => go(link.href, s.tab)}
                                className="flex items-center justify-between w-full text-left px-3 py-2.5 rounded-xl font-body text-xs text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                              >
                                <span>{s.label}</span>
                                <ArrowRight size={11} className="text-[#F59E0B]" />
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </nav>
          </div>

          {/* Right: Theme Switch & Pill CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => go('/login')}
              className="btn btn-ghost text-sm px-5 py-2.5"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => go('/signup')}
              className="btn btn-primary text-sm px-5 py-2.5"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(v => !v)}
              className="w-10 h-10 rounded-full bg-[#1D1C26] border border-white/[0.08] flex items-center justify-center text-white/80 hover:text-white transition-colors"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/75"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-[#16151D] border-l border-white/[0.08] flex flex-col pt-6 pb-8 px-6"
            >
              <div className="flex items-center justify-between pb-5 mb-4 border-b border-white/[0.08]">
                <img
                  src="/Images/logo.png"
                  alt="MOG Dynamics"
                  className="h-8 w-auto brand-logo"
                />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-white/70 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-col gap-1 overflow-y-auto">
                {links.map(link => (
                  <div key={link.label}>
                    <button
                      type="button"
                      onClick={() => go(link.href)}
                      className="w-full text-left py-3 px-3 font-heading font-semibold text-base text-white/80 hover:text-white hover:bg-white/[0.05] transition-colors rounded-xl"
                    >
                      {link.label}
                    </button>
                    {link.sub && (
                      <div className="pl-4 pb-2 flex flex-col gap-1">
                        {link.sub.map(s => (
                          <button
                            type="button"
                            key={s.label}
                            onClick={() => go(link.href, s.tab)}
                            className="text-left py-1.5 px-3 font-body text-xs text-white/50 hover:text-[#F59E0B] transition-colors rounded-lg"
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-white/[0.08] flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => go('/login')}
                  className="btn btn-ghost w-full"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => go('/signup')}
                  className="btn btn-primary w-full"
                >
                  Sign Up
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
