import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
  PackageSearch,
} from 'lucide-react'

type Cat = 'All' | 'Air' | 'Sea' | 'Local' | 'Warehouse'
const cats: Cat[] = ['All', 'Air', 'Sea', 'Local', 'Warehouse']

interface GalleryItem {
  id: number
  code: string
  cat: Exclude<Cat, 'All'>
  label: string
  meta: string
  detail: string
  hub: string
  sla: string
  bookingMethod: 'air' | 'sea' | 'road'
}

const items: GalleryItem[] = [
  {
    id: 1,
    code: 'OPS-01',
    cat: 'Air',
    label: 'Air Freight Operations',
    meta: 'LOS · MMIA Cargo Terminal',
    detail:
      'Priority tarmac loading and express air charter coordination connecting Lagos directly to Europe, UAE, North America, and Asia.',
    hub: 'MMIA Terminal, Lagos',
    sla: '24–72 hrs Express',
    bookingMethod: 'air',
  },
  {
    id: 2,
    code: 'OPS-02',
    cat: 'Sea',
    label: 'Container Terminal',
    meta: 'FCL & LCL · Global Ports',
    detail:
      'Full-container and consolidated ocean freight managed with end-to-end port release, customs brokerage, and inland staging.',
    hub: 'Apapa & Global Ports',
    sla: 'FCL / LCL Weekly Sailings',
    bookingMethod: 'sea',
  },
  {
    id: 3,
    code: 'OPS-03',
    cat: 'Warehouse',
    label: 'Warehousing & Storage',
    meta: 'Ikeja Hub · Inventory Control',
    detail:
      '24/7 monitored storage, palletised racking, and digital barcode inventory control staged for scheduled dispatch.',
    hub: 'Ikeja Hub, Lagos',
    sla: '24/7 Access & Audit',
    bookingMethod: 'road',
  },
  {
    id: 4,
    code: 'OPS-04',
    cat: 'Local',
    label: 'Express Dispatch Riders',
    meta: 'Same-Day · Lagos Metro',
    detail:
      'Agile last-mile dispatch riders covering Ikeja, Victoria Island, Lekki, and mainland commercial corridors within hours.',
    hub: 'Lagos Metro Network',
    sla: 'Same-Day Doorstep',
    bookingMethod: 'road',
  },
  {
    id: 5,
    code: 'OPS-05',
    cat: 'Local',
    label: 'Interstate Delivery Fleet',
    meta: 'GPS-Tracked · Nationwide',
    detail:
      'Dedicated haulage vans and sealed box trucks connecting Lagos to Abuja, Port Harcourt, Kano, and Ibadan with live telemetry.',
    hub: '36 States Coverage',
    sla: '24–48 hrs Interstate',
    bookingMethod: 'road',
  },
  {
    id: 6,
    code: 'OPS-06',
    cat: 'Warehouse',
    label: 'Packaging & Labelling',
    meta: 'IATA Compliant · Crating',
    detail:
      'Custom shock-proof crating, moisture sealing, and airway-bill barcoding engineered for fragile electronics and commercial goods.',
    hub: 'Ikeja Packing Bay',
    sla: 'IATA Ready Seal',
    bookingMethod: 'air',
  },
  {
    id: 7,
    code: 'OPS-07',
    cat: 'Air',
    label: 'International Cargo Screening',
    meta: 'Customs Cleared · 50+ Countries',
    detail:
      'Pre-clearance documentation verification and automated security screening to eliminate airport bottlenecks on urgent cargo.',
    hub: 'Export Clearance Desk',
    sla: 'Pre-Cleared Release',
    bookingMethod: 'air',
  },
  {
    id: 8,
    code: 'OPS-08',
    cat: 'Sea',
    label: 'Sea Port Operations',
    meta: 'Apapa & Tin Can · Clearance',
    detail:
      'Licensed maritime clearing agents overseeing vessel berth arrival, customs inspection, and direct container transfer.',
    hub: 'Apapa & Tin Can Island',
    sla: 'Direct Port Transfer',
    bookingMethod: 'sea',
  },
]

function OperationScene({
  id,
  reduceMotion,
  large = false,
}: {
  id: number
  reduceMotion: boolean
  large?: boolean
}) {
  const heightCls = large ? 'h-48 sm:h-56' : 'h-40 sm:h-44'

  return (
    <div
      className={`theme-dark-canvas relative w-full ${heightCls} rounded-xl bg-[#121117] border border-white/[0.06] overflow-hidden flex items-center justify-center p-4`}
    >
      {/* Subtle architectural grid lines */}
      <svg
        viewBox="0 0 360 180"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <line x1="24" y1="146" x2="336" y2="146" stroke="#262532" strokeWidth="1.5" />
        <line x1="24" y1="36" x2="336" y2="36" stroke="#1E1D28" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="180" y1="18" x2="180" y2="164" stroke="#1E1D28" strokeWidth="1" strokeDasharray="4 6" />

        {id === 1 && (
          <>
            {/* Flight path arc */}
            <path d="M44 134 Q180 28 316 116" stroke="#262532" strokeWidth="2" strokeDasharray="5 5" />
            <motion.path
              d="M44 134 Q180 28 316 116"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="8 8"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -32] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            />
            <circle cx="44" cy="134" r="6" fill="#F59E0B" />
            <circle cx="316" cy="116" r="6" fill="#10B981" />
            {/* Stylized Cargo Jet */}
            <motion.g
              transform="translate(132, 42)"
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="14" y="28" width="76" height="18" rx="9" fill="#F4F4F6" />
              <path d="M78 28 L98 37 L78 46 Z" fill="#F59E0B" />
              <path d="M18 28 L8 14 L26 28 Z" fill="#F59E0B" />
              <path d="M42 28 L58 8 L66 28 Z" fill="#D1D5DB" />
              <path d="M42 46 L56 62 L64 46 Z" fill="#D1D5DB" />
              <rect x="34" y="33" width="32" height="5" rx="2.5" fill="#121117" />
            </motion.g>
            {/* Tarmac Cargo Dolly */}
            <rect x="74" y="130" width="34" height="16" rx="3" fill="#22202B" stroke="#F59E0B" strokeWidth="1.5" />
            <rect x="116" y="130" width="34" height="16" rx="3" fill="#22202B" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          </>
        )}

        {id === 2 && (
          <>
            {/* Waterline */}
            <path d="M28 146 Q90 138 152 146 T276 146 T336 146" stroke="#38BDF8" strokeWidth="2" />
            {/* Gantry Crane */}
            <path d="M76 146 L76 34 L250 34" stroke="#F59E0B" strokeWidth="3" />
            <line x1="76" y1="62" x2="112" y2="34" stroke="#F59E0B" strokeWidth="2" />
            <line x1="210" y1="34" x2="210" y2="66" stroke="#9CA3AF" strokeWidth="1.5" />
            {/* Hoisted Container */}
            <motion.rect
              x="184"
              y="66"
              width="52"
              height="24"
              rx="3"
              fill="#F59E0B"
              animate={reduceMotion ? undefined : { y: [66, 72, 66] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Stacked Containers */}
            <rect x="128" y="120" width="54" height="22" rx="3" fill="#38BDF8" />
            <rect x="188" y="120" width="54" height="22" rx="3" fill="#22202B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="248" y="120" width="54" height="22" rx="3" fill="#34D399" />
            <rect x="158" y="96" width="54" height="22" rx="3" fill="#22202B" stroke="#F59E0B" strokeWidth="1.5" />
          </>
        )}

        {id === 3 && (
          <>
            {/* Warehouse Racks */}
            <rect x="52" y="42" width="110" height="104" rx="6" fill="#1A1922" stroke="#2E2C3B" strokeWidth="1.5" />
            <line x1="52" y1="76" x2="162" y2="76" stroke="#2E2C3B" strokeWidth="1.5" />
            <line x1="52" y1="110" x2="162" y2="110" stroke="#2E2C3B" strokeWidth="1.5" />
            <rect x="64" y="50" width="38" height="22" rx="3" fill="#FDE68A" />
            <rect x="112" y="50" width="38" height="22" rx="3" fill="#F59E0B" />
            <rect x="64" y="84" width="38" height="22" rx="3" fill="#22202B" stroke="#F59E0B" strokeWidth="1.5" />
            <rect x="112" y="84" width="38" height="22" rx="3" fill="#34D399" />
            <rect x="64" y="118" width="86" height="22" rx="3" fill="#22202B" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            {/* Scanner & Status Card */}
            <rect x="198" y="54" width="110" height="92" rx="8" fill="#1A1922" stroke="#F59E0B" strokeWidth="1.5" />
            <rect x="214" y="70" width="54" height="8" rx="4" fill="#F59E0B" />
            <rect x="214" y="86" width="78" height="6" rx="3" fill="#374151" />
            <rect x="214" y="98" width="64" height="6" rx="3" fill="#374151" />
            <circle cx="282" cy="124" r="11" fill="#10B981" />
            <path d="M277 124 L280 127 L287 120" stroke="#121117" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {id === 4 && (
          <>
            {/* Urban Metro Grid + Active Route */}
            <rect x="42" y="34" width="276" height="112" rx="10" fill="#1A1922" stroke="#262532" strokeWidth="1.5" />
            <path d="M72 118 L142 118 L142 74 L238 74 L238 56 L290 56" stroke="#2E2C3B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <motion.path
              d="M72 118 L142 118 L142 74 L238 74 L238 56 L290 56"
              stroke="#34D399"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 10"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -40] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            <circle cx="72" cy="118" r="8" fill="#F59E0B" />
            <circle cx="72" cy="118" r="3" fill="#121117" />
            <circle cx="290" cy="56" r="8" fill="#34D399" />
            <circle cx="290" cy="56" r="3" fill="#121117" />
            {/* Express Rider Badge */}
            <rect x="156" y="96" width="84" height="32" rx="8" fill="#121117" stroke="#34D399" strokeWidth="1.5" />
            <rect x="168" y="106" width="36" height="5" rx="2.5" fill="#F4F4F6" />
            <rect x="168" y="115" width="56" height="4" rx="2" fill="#34D399" />
          </>
        )}

        {id === 5 && (
          <>
            {/* Interstate Highway Line */}
            <line x1="32" y1="146" x2="328" y2="146" stroke="#F59E0B" strokeWidth="2.5" />
            {/* Haulage Truck */}
            <motion.g
              transform="translate(88, 64)"
              animate={reduceMotion ? undefined : { x: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="0" y="8" width="118" height="58" rx="6" fill="#22202B" stroke="#F59E0B" strokeWidth="2" />
              <rect x="16" y="22" width="64" height="10" rx="3" fill="#F59E0B" />
              <rect x="16" y="38" width="44" height="6" rx="3" fill="#9CA3AF" />
              <path d="M122 24 H158 L174 44 V66 H122 V24 Z" fill="#F4F4F6" />
              <path d="M132 30 H154 L164 42 H132 V30 Z" fill="#121117" />
              <circle cx="34" cy="72" r="11" fill="#121117" stroke="#F59E0B" strokeWidth="3" />
              <circle cx="94" cy="72" r="11" fill="#121117" stroke="#F59E0B" strokeWidth="3" />
              <circle cx="152" cy="72" r="11" fill="#121117" stroke="#F59E0B" strokeWidth="3" />
            </motion.g>
          </>
        )}

        {id === 6 && (
          <>
            {/* IATA Sealed Crate & Barcode */}
            <g transform="translate(80, 32)">
              <rect x="20" y="18" width="160" height="96" rx="10" fill="#FDE68A" />
              <rect x="86" y="18" width="28" height="34" fill="#F59E0B" />
              <rect x="38" y="62" width="74" height="36" rx="5" fill="#FFFFFF" />
              <rect x="46" y="70" width="42" height="5" rx="2" fill="#121117" />
              <rect x="46" y="79" width="28" height="4" rx="2" fill="#9CA3AF" />
              <rect x="46" y="87" width="54" height="4" rx="2" fill="#F59E0B" />
              {/* Barcode Lines */}
              <rect x="128" y="64" width="3" height="32" fill="#121117" />
              <rect x="134" y="64" width="6" height="32" fill="#121117" />
              <rect x="144" y="64" width="2" height="32" fill="#121117" />
              <rect x="149" y="64" width="5" height="32" fill="#121117" />
              <rect x="158" y="64" width="3" height="32" fill="#121117" />
              <rect x="164" y="64" width="4" height="32" fill="#121117" />
            </g>
          </>
        )}

        {id === 7 && (
          <>
            {/* Security Screening Arch */}
            <rect x="64" y="42" width="232" height="104" rx="10" fill="#1A1922" stroke="#262532" strokeWidth="1.5" />
            <rect x="136" y="54" width="88" height="62" rx="6" fill="#121117" stroke="#F59E0B" strokeWidth="2" />
            <motion.line
              x1="142"
              x2="218"
              y1="66"
              y2="66"
              stroke="#10B981"
              strokeWidth="2.5"
              animate={reduceMotion ? undefined : { y1: [64, 108, 64], y2: [64, 108, 64] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="158" y="74" width="44" height="28" rx="4" fill="#22202B" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="264" cy="70" r="14" fill="#10B981" />
            <path d="M258 70 L262 74 L270 66" stroke="#121117" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="82" y="128" width="196" height="8" rx="4" fill="#262532" />
          </>
        )}

        {id === 8 && (
          <>
            {/* Maritime Port Berth */}
            <path d="M28 144 Q100 136 180 144 T332 144" stroke="#38BDF8" strokeWidth="2.5" />
            <path d="M68 122 L92 142 H268 L292 114 H104 L68 122 Z" fill="#22202B" stroke="#38BDF8" strokeWidth="2" />
            <rect x="116" y="92" width="44" height="22" rx="3" fill="#F59E0B" />
            <rect x="166" y="92" width="44" height="22" rx="3" fill="#38BDF8" />
            <rect x="216" y="76" width="38" height="38" rx="4" fill="#F4F4F6" />
            <rect x="224" y="84" width="22" height="8" rx="2" fill="#121117" />
            <circle cx="96" cy="56" r="16" fill="#1A1922" stroke="#38BDF8" strokeWidth="2" />
            <path d="M96 46 V64 M90 52 H102 M88 59 C88 65 104 65 104 59" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </svg>

      <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest text-white/35">
        {items.find(i => i.id === id)?.code}
      </span>
    </div>
  )
}

export default function GallerySection() {
  const navigate = useNavigate()
  const reduceMotion = Boolean(useReducedMotion())
  const [active, setActive] = useState<Cat>('All')
  const [lightIndex, setLightIndex] = useState<number | null>(null)

  const filtered = active === 'All' ? items : items.filter(i => i.cat === active)
  const lightItem = lightIndex !== null ? filtered[lightIndex] ?? null : null

  useEffect(() => {
    if (lightIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightIndex(null)
      if (e.key === 'ArrowRight')
        setLightIndex(idx => (idx === null ? null : (idx + 1) % filtered.length))
      if (e.key === 'ArrowLeft')
        setLightIndex(idx => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightIndex, filtered.length])

  const getCount = (cat: Cat) =>
    cat === 'All' ? items.length : items.filter(i => i.cat === cat).length

  return (
    <section id="gallery" className="bg-[#121117] pt-14 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
      <div className="container-wide">
        {/* Editorial Hero Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 mb-10 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <div className="section-label mb-3">
              <span className="label-tag text-[#F59E0B]">Operations Gallery</span>
            </div>
            <h1 className="display-lg text-white">
              Inside our global <span className="text-[#F59E0B]">logistics network.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="font-body text-white/60 text-sm sm:text-base leading-relaxed">
              Explore every stage of our freight operation — from Ikeja warehousing and airport tarmac loading to deep-sea port clearance and doorstep dispatch.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.07]">
              <div>
                <div className="font-heading font-extrabold text-xl text-white">50+</div>
                <div className="font-body text-[11px] text-white/45 mt-0.5">Countries Served</div>
              </div>
              <div>
                <div className="font-heading font-extrabold text-xl text-[#F59E0B]">8</div>
                <div className="font-body text-[11px] text-white/45 mt-0.5">Core Divisions</div>
              </div>
              <div>
                <div className="font-heading font-extrabold text-xl text-white">24/7</div>
                <div className="font-body text-[11px] text-white/45 mt-0.5">Hub Operations</div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {cats.map(c => {
              const isActive = active === c
              return (
                <button
                  type="button"
                  key={c}
                  onClick={() => {
                    setActive(c)
                    setLightIndex(null)
                  }}
                  className={`inline-flex items-center gap-2 font-body text-xs px-4 py-2 rounded-full border transition-colors ${
                    isActive
                      ? 'bg-[#F59E0B] border-[#F59E0B] text-[#121117] font-semibold'
                      : 'border-white/[0.09] bg-[#1A1922] text-white/65 hover:text-white hover:border-white/25'
                  }`}
                >
                  <span>{c}</span>
                  <span
                    className={`text-[10px] font-mono ${
                      isActive ? 'text-[#121117]/75' : 'text-white/40'
                    }`}
                  >
                    {getCount(c)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="font-body text-xs text-white/40">
            Click any operation to inspect specifications
          </div>
        </div>

        {/* Asymmetric Modern Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const isLead = active === 'All' && index === 0
              const isSecond = active === 'All' && index === 1
              const colSpan =
                active !== 'All'
                  ? 'lg:col-span-6'
                  : isLead
                    ? 'md:col-span-2 lg:col-span-7'
                    : isSecond
                      ? 'lg:col-span-5'
                      : 'lg:col-span-4'

              return (
                <motion.button
                  type="button"
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setLightIndex(index)}
                  className={`group text-left rounded-2xl bg-[#16151D] border border-white/[0.08] hover:border-[#F59E0B]/50 hover:bg-[#1A1922] transition-colors p-5 flex flex-col justify-between gap-4 ${colSpan}`}
                >
                  <div className="flex items-center justify-between gap-3 w-full">
                    <div className="flex items-center gap-2">
                      <span className="label-tag text-[#FACC15] bg-[#24222D] border border-white/[0.07] px-2.5 py-1 rounded-full">
                        {item.cat}
                      </span>
                      <span className="font-body text-[11px] text-white/45 truncate">
                        {item.meta}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#24222D] border border-white/[0.08] flex items-center justify-center flex-shrink-0 text-white/60 group-hover:text-[#121117] group-hover:bg-[#F59E0B] group-hover:border-[#F59E0B] transition-colors">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>

                  <OperationScene
                    id={item.id}
                    reduceMotion={reduceMotion}
                    large={isLead || isSecond || active !== 'All'}
                  />

                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-heading font-bold text-white text-base sm:text-lg leading-snug group-hover:text-[#FACC15] transition-colors">
                      {item.label}
                    </h2>
                    <p className="font-body text-white/55 text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {item.detail}
                    </p>
                  </div>
                </motion.button>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA Bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
              Ready to dispatch cargo through our network?
            </h3>
            <p className="font-body text-white/50 text-xs sm:text-sm mt-1">
              Schedule a shipment online or monitor live milestones with your tracking number.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="btn btn-primary text-xs sm:text-sm px-6 py-3"
            >
              Book a Shipment <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/tracking')}
              className="btn btn-ghost text-xs sm:text-sm px-6 py-3"
            >
              <PackageSearch size={14} /> Track Cargo
            </button>
          </div>
        </div>
      </div>

      {/* Redesigned Split Inspection Lightbox */}
      <AnimatePresence>
        {lightItem && lightIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightIndex(null)}
          >
            <div className="absolute inset-0 bg-black/80" />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-[#1A1922] border border-white/[0.1] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="label-tag text-[#F59E0B] bg-[#F59E0B]/15 border border-[#F59E0B]/30 px-3 py-1 rounded-full">
                    {lightItem.cat} Operations
                  </span>
                  <span className="font-mono text-xs text-white/40">{lightItem.code}</span>
                </div>
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightIndex(null)}
                  className="w-9 h-9 rounded-full bg-[#24222D] hover:bg-[#312E3D] flex items-center justify-center transition-colors"
                >
                  <X size={16} className="text-white" />
                </button>
              </div>

              <OperationScene id={lightItem.id} reduceMotion={reduceMotion} large />

              <div className="mt-6">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                  {lightItem.label}
                </h3>
                <p className="font-body text-white/65 text-sm leading-relaxed mt-2">
                  {lightItem.detail}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-white/[0.08]">
                  <div className="rounded-xl bg-[#121117] border border-white/[0.06] px-4 py-3">
                    <div className="font-body text-[11px] text-white/45">Operating Hub</div>
                    <div className="font-heading font-semibold text-xs sm:text-sm text-white mt-0.5">
                      {lightItem.hub}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#121117] border border-white/[0.06] px-4 py-3">
                    <div className="font-body text-[11px] text-white/45">Dispatch Standard</div>
                    <div className="font-heading font-semibold text-xs sm:text-sm text-[#F59E0B] mt-0.5">
                      {lightItem.sla}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-5 border-t border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightIndex((lightIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="btn btn-ghost text-xs px-3.5 py-2"
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>
                  <span className="font-body text-xs text-white/45 px-2">
                    {lightIndex + 1} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightIndex((lightIndex + 1) % filtered.length)}
                    className="btn btn-ghost text-xs px-3.5 py-2"
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLightIndex(null)
                    navigate(`/booking?method=${lightItem.bookingMethod}`)
                  }}
                  className="btn btn-primary text-xs px-5 py-2.5"
                >
                  Book This Service <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
