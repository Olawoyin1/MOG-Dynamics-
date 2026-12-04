import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Plane,
  Ship,
  Warehouse,
  Bike,
  Truck,
  PackageCheck,
  Anchor,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react'

type Cat = 'All' | 'Air' | 'Sea' | 'Local' | 'Warehouse'
const cats: Cat[] = ['All', 'Air', 'Sea', 'Local', 'Warehouse']

interface GalleryItem {
  id: number
  cat: Exclude<Cat, 'All'>
  label: string
  meta: string
  detail: string
  Icon: typeof Plane
  bentoCol: string
  iconBg: string
  iconColor: string
}

const items: GalleryItem[] = [
  {
    id: 1,
    cat: 'Air',
    label: 'Air Freight Operations',
    meta: 'LOS · MMIA Cargo Terminal',
    detail: 'Priority tarmac loading and express air charter coordination connecting Lagos to Europe, UAE, North America, and Asia.',
    Icon: Plane,
    bentoCol: 'md:col-span-2 md:row-span-2',
    iconBg: 'bg-[#F59E0B]/15 border-[#F59E0B]/30',
    iconColor: 'text-[#F59E0B]',
  },
  {
    id: 2,
    cat: 'Sea',
    label: 'Container Terminal',
    meta: 'FCL & LCL · Global Ports',
    detail: 'Full-container and consolidated ocean freight managed with end-to-end customs clearance and port release.',
    Icon: Ship,
    bentoCol: 'md:col-span-1 md:row-span-1',
    iconBg: 'bg-sky-400/15 border-sky-400/30',
    iconColor: 'text-sky-400',
  },
  {
    id: 3,
    cat: 'Warehouse',
    label: 'Warehousing & Storage',
    meta: 'Ikeja Hub · Inventory Control',
    detail: '24/7 monitored storage, palletized staging, and barcode inventory tracking ready for scheduled dispatch.',
    Icon: Warehouse,
    bentoCol: 'md:col-span-1 md:row-span-2',
    iconBg: 'bg-amber-300/15 border-amber-300/30',
    iconColor: 'text-amber-300',
  },
  {
    id: 4,
    cat: 'Local',
    label: 'Express Dispatch Riders',
    meta: 'Same-Day · Lagos Metro',
    detail: 'Agile last-mile dispatch across Ikeja, Victoria Island, Lekki, and mainland commercial corridors.',
    Icon: Bike,
    bentoCol: 'md:col-span-1 md:row-span-1',
    iconBg: 'bg-emerald-300/15 border-emerald-300/30',
    iconColor: 'text-emerald-300',
  },
  {
    id: 5,
    cat: 'Local',
    label: 'Interstate Delivery Fleet',
    meta: 'GPS-Tracked · Nationwide',
    detail: 'Dedicated haulage vans and box trucks connecting Lagos to Abuja, Port Harcourt, Kano, and Ibadan.',
    Icon: Truck,
    bentoCol: 'md:col-span-2 md:row-span-1',
    iconBg: 'bg-[#F59E0B]/15 border-[#F59E0B]/30',
    iconColor: 'text-[#F59E0B]',
  },
  {
    id: 6,
    cat: 'Warehouse',
    label: 'Packaging & Labelling',
    meta: 'IATA Compliant · Crating',
    detail: 'Custom shock-proof boxing, moisture sealing, and airway-bill barcoding for fragile and commercial cargo.',
    Icon: PackageCheck,
    bentoCol: 'md:col-span-2 md:row-span-1',
    iconBg: 'bg-amber-400/15 border-amber-400/30',
    iconColor: 'text-amber-400',
  },
  {
    id: 7,
    cat: 'Air',
    label: 'International Cargo Screening',
    meta: 'Customs Cleared · 50+ Countries',
    detail: 'Pre-clearance documentation review and security screening to prevent airport delays on urgent freight.',
    Icon: Plane,
    bentoCol: 'md:col-span-2 md:row-span-1',
    iconBg: 'bg-[#F59E0B]/15 border-[#F59E0B]/30',
    iconColor: 'text-[#F59E0B]',
  },
  {
    id: 8,
    cat: 'Sea',
    label: 'Sea Port Operations',
    meta: 'Apapa & Tin Can · Clearance',
    detail: 'Dedicated maritime clearing agents overseeing vessel arrival, customs inspection, and inland haulage.',
    Icon: Anchor,
    bentoCol: 'md:col-span-2 md:row-span-1',
    iconBg: 'bg-sky-400/15 border-sky-400/30',
    iconColor: 'text-sky-400',
  },
]

export default function GallerySection() {
  const [active, setActive] = useState<Cat>('All')
  const [lightIndex, setLightIndex] = useState<number | null>(null)

  const filtered = active === 'All' ? items : items.filter(i => i.cat === active)
  const lightItem = lightIndex !== null ? filtered[lightIndex] ?? null : null

  useEffect(() => {
    if (lightIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightIndex(null)
      if (e.key === 'ArrowRight') setLightIndex(idx => (idx === null ? null : (idx + 1) % filtered.length))
      if (e.key === 'ArrowLeft')
        setLightIndex(idx => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightIndex, filtered.length])

  return (
    <section id="gallery" className="bg-[#16151D] section-gap overflow-hidden">
      <div className="container-wide">
        <div className="section-label">
          <span className="label-tag text-[#F59E0B]">Operations Gallery</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="display-lg text-white">A closer look at</h2>
            <h2 className="display-lg text-[#F59E0B]">how we move the world.</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {cats.map(c => (
              <button
                type="button"
                key={c}
                onClick={() => {
                  setActive(c)
                  setLightIndex(null)
                }}
                className={`font-body text-xs px-4 py-2 rounded-full border transition-colors ${
                  active === c
                    ? 'bg-[#F59E0B] border-[#F59E0B] text-[#121117] font-medium'
                    : 'border-white/[0.09] bg-[#22202B] text-white/60 hover:text-white hover:border-white/25'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className={`grid gap-3.5 ${
            active === 'All'
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px]'
              : 'grid-cols-1 sm:grid-cols-2 auto-rows-[230px]'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const Icon = item.Icon
              return (
                <motion.button
                  type="button"
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setLightIndex(index)}
                  className={`group relative text-left overflow-hidden rounded-2xl surface hover:border-white/[0.2] hover:bg-[#201E29] transition-colors p-5 flex flex-col justify-between ${
                    active === 'All' ? item.bentoCol : ''
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="label-tag text-white/60 bg-[#24222D] border border-white/[0.08] px-3 py-1 rounded-full">
                      {item.cat}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#24222D] border border-white/[0.08] flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:border-[#F59E0B]/50 transition-all">
                      <Maximize2 size={12} className="text-white/75 group-hover:text-[#F59E0B]" />
                    </div>
                  </div>

                  <div className="flex items-center justify-center my-auto py-2">
                    <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center group-hover:scale-105 transition-transform duration-200 ${item.iconBg}`}>
                      <Icon size={28} className={item.iconColor} />
                    </div>
                  </div>

                  <div>
                    <div className="font-heading font-bold text-white text-sm sm:text-base leading-snug">
                      {item.label}
                    </div>
                    <div className="font-body text-white/45 text-xs mt-0.5">{item.meta}</div>
                  </div>
                </motion.button>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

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
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-3xl overflow-hidden bg-[#1A1922] border border-white/[0.1] p-7 sm:p-9"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="label-tag text-[#F59E0B] bg-[#F59E0B]/15 border border-[#F59E0B]/30 px-3 py-1 rounded-full">
                  {lightItem.cat} Operations
                </span>
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightIndex(null)}
                  className="w-9 h-9 rounded-full bg-[#24222D] hover:bg-[#312E3D] flex items-center justify-center transition-colors"
                >
                  <X size={16} className="text-white" />
                </button>
              </div>

              <div className="flex flex-col items-center text-center py-6">
                <div className={`w-20 h-20 rounded-3xl border flex items-center justify-center mb-5 ${lightItem.iconBg}`}>
                  <lightItem.Icon size={36} className={lightItem.iconColor} />
                </div>
                <h3 className="font-heading font-bold text-2xl text-white mb-1.5">
                  {lightItem.label}
                </h3>
                <div className="label-tag text-white/50 mb-4">{lightItem.meta}</div>
                <p className="font-body text-white/65 text-sm leading-relaxed max-w-md">
                  {lightItem.detail}
                </p>
              </div>

              <div className="flex items-center justify-between pt-5 mt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() =>
                    setLightIndex((lightIndex - 1 + filtered.length) % filtered.length)
                  }
                  className="btn btn-ghost text-xs px-4 py-2"
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span className="font-body text-xs text-white/45">
                  {lightIndex + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightIndex((lightIndex + 1) % filtered.length)}
                  className="btn btn-ghost text-xs px-4 py-2"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
