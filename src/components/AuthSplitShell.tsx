import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

export type AuthShowcaseVariant = 'regular' | 'sme' | 'login'

function AuthShowcaseGraphic({
  variant,
  reduceMotion,
}: {
  variant: AuthShowcaseVariant
  reduceMotion: boolean
}) {
  return (
    <div className="theme-dark-canvas rounded-2xl bg-[#121117] border border-white/[0.06] p-3.5 overflow-hidden">
      <svg viewBox="0 0 320 142" fill="none" className="w-full max-h-28 h-auto" aria-hidden="true">
        <circle cx="160" cy="74" r="54" fill="#1A1922" />

        <path
          d="M36 102 Q160 18 284 102"
          stroke="#262532"
          strokeWidth="2.5"
          strokeDasharray="5 5"
        />
        <motion.path
          d="M36 102 Q160 18 284 102"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeDasharray="7 8"
          animate={reduceMotion ? undefined : { strokeDashoffset: [0, -30] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />

        <circle cx="36" cy="102" r="7" fill="#F59E0B" />
        <circle cx="36" cy="102" r="3" fill="#121117" />
        <circle cx="284" cy="102" r="7" fill="#10B981" />
        <circle cx="284" cy="102" r="3" fill="#121117" />

        {variant === 'sme' ? (
          <g transform="translate(88, 32)">
            <motion.g
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="14" y="20" width="116" height="58" rx="10" fill="#22202B" stroke="#F59E0B" strokeWidth="2" />
              <rect x="28" y="34" width="38" height="28" rx="5" fill="#86EFAC" />
              <rect x="74" y="34" width="42" height="12" rx="4" fill="#F59E0B" />
              <rect x="74" y="52" width="28" height="8" rx="3" fill="#93C5FD" />
              <circle cx="122" cy="22" r="14" fill="#10B981" />
              <path
                d="M116 22 L120 26 L128 18"
                stroke="#121117"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </g>
        ) : (
          <g transform="translate(96, 32)">
            <motion.g
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="24" y="14" width="80" height="68" rx="12" fill="#FDE68A" />
              <rect x="56" y="14" width="16" height="24" fill="#F59E0B" />
              <rect x="36" y="48" width="44" height="22" rx="4" fill="#FFFFFF" />
              <rect x="42" y="54" width="26" height="4" rx="2" fill="#1F2937" />
              <rect x="42" y="61" width="18" height="3" rx="1.5" fill="#9CA3AF" />
              <rect x="82" y="6" width="38" height="22" rx="11" fill="#86EFAC" />
              <path
                d="M95 17 L99 21 L107 13"
                stroke="#121117"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </g>
        )}

        <motion.path
          d="M72 30 L74 35 L79 37 L74 39 L72 44 L70 39 L65 37 L70 35 Z"
          fill="#FACC15"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '72px', originY: '37px' }}
        />
        <motion.path
          d="M248 30 L250 35 L255 37 L250 39 L248 44 L246 39 L241 37 L246 35 Z"
          fill="#86EFAC"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '248px', originY: '37px' }}
        />
      </svg>

      <div className="flex items-center justify-between text-[11px] font-body text-white/55 mt-2.5 pt-2.5 border-t border-white/[0.07]">
        <span>Lagos Hub (LOS)</span>
        <span className="text-[#F59E0B] font-medium">
          {variant === 'sme'
            ? 'Enterprise Corridor'
            : variant === 'login'
              ? 'Client & SME Portal'
              : 'Global Door-to-Door'}
        </span>
        <span>50+ Countries</span>
      </div>
    </div>
  )
}

interface AuthSplitShellProps {
  variant: AuthShowcaseVariant
  tag: string
  headline: ReactNode
  subtitle: string
  children: ReactNode
  centerForm?: boolean
}

export default function AuthSplitShell({
  variant,
  tag,
  headline,
  subtitle,
  children,
  centerForm = false,
}: AuthSplitShellProps) {
  const reduceMotion = Boolean(useReducedMotion())

  return (
    <main
      data-lenis-prevent
      className="min-h-screen md:fixed md:inset-0 w-full bg-[#121117] flex flex-col md:flex-row md:overflow-hidden"
    >
      {/* Left Static Showcase Section */}
      <aside className="w-full md:w-[40%] lg:w-[42%] md:h-full md:shrink-0 bg-[#16151D] border-b md:border-b-0 md:border-r border-white/[0.07] md:overflow-hidden flex flex-col justify-between gap-4 p-6 sm:p-7 lg:p-9">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex self-start" aria-label="MOG Dynamics Home">
            <img
              src="/Images/logo.png"
              alt="MOG Dynamics"
              className="h-8 sm:h-9 w-auto brand-logo"
            />
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-col gap-4 my-auto">
          <div>
            <div className="section-label mb-2">
              <span className="label-tag text-[#F59E0B]">{tag}</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white leading-tight mb-2">
              {headline}
            </h1>
            <p className="font-body text-white/55 text-sm leading-relaxed max-w-md">
              {subtitle}
            </p>
          </div>

          <AuthShowcaseGraphic variant={variant} reduceMotion={reduceMotion} />
        </div>

        <div className="flex items-center justify-between text-xs font-body text-white/40 pt-3 border-t border-white/[0.07]">
          <span>MOG Dynamics Logistics</span>
          <span>Lagos · UK · US</span>
        </div>
      </aside>

      {/* Right Scrollable Form Section */}
      <section
        data-lenis-prevent
        className={`w-full md:flex-1 md:h-full md:min-h-0 bg-[#121117] md:overflow-y-auto p-6 sm:p-8 lg:px-14 lg:py-10 ${
          centerForm ? 'flex flex-col' : ''
        }`}
      >
        {children}
      </section>
    </main>
  )
}

