import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Package, Truck, Globe2, Plane, Ship, Zap, ArrowUpRight } from 'lucide-react'

export type ShippingMethodId = 'air' | 'sea' | 'road'

const services: {
  id: string
  Icon: typeof Package
  title: string
  desc: string
  tag: string
  method: ShippingMethodId
}[] = [
  {
    id: '01',
    Icon: Package,
    title: 'Packaging & Storage',
    desc: 'Export-grade protective crating, shrink-wrapping, and secure climate-aware warehousing from origin to dispatch.',
    tag: 'Fulfillment',
    method: 'road',
  },
  {
    id: '02',
    Icon: Truck,
    title: 'Cargo & Dispatch',
    desc: 'Scheduled pickup, consolidation, and streamlined dispatch with end-to-end barcode and milestone visibility.',
    tag: 'Operations',
    method: 'road',
  },
  {
    id: '03',
    Icon: Globe2,
    title: 'Worldwide Transport',
    desc: 'Door-to-door international freight connecting Nigerian businesses to global trade hubs with full customs support.',
    tag: 'Global Door-to-Door',
    method: 'air',
  },
  {
    id: '04',
    Icon: Plane,
    title: 'International Air Freight',
    desc: 'Priority air cargo lanes for urgent commercial goods, electronics, and time-critical parcels worldwide.',
    tag: '2–5 Days Transit',
    method: 'air',
  },
  {
    id: '05',
    Icon: Ship,
    title: 'Sea Freight',
    desc: 'Cost-effective ocean shipping with FCL and LCL container options tailored for bulk inventory and heavy equipment.',
    tag: 'FCL & LCL',
    method: 'sea',
  },
  {
    id: '06',
    Icon: Zap,
    title: 'Fast Local & Interstate',
    desc: 'Rapid same-day delivery across Lagos and express next-day interstate dispatch across major Nigerian cities.',
    tag: 'Same-Day Lagos',
    method: 'road',
  },
]

interface ServicesSectionProps {
  onSelectMethod?: (method: ShippingMethodId) => void
}

export default function ServicesSection({ onSelectMethod }: ServicesSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const handleBookService = (method: ShippingMethodId) => {
    onSelectMethod?.(method)
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" ref={ref} className="bg-[#121117] section-gap overflow-hidden">
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="section-label"
            >
              <span className="label-tag text-[#FF5C1A]">What We Do</span>
            </motion.div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: 72 }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="display-lg text-white"
              >
                Logistics
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: 72 }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="display-lg text-[#FF5C1A]"
              >
                without limits.
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 font-body text-white/50 text-sm sm:text-base leading-relaxed"
          >
            Select any logistics mode below to pre-configure your booking with dedicated routing, customs clearance, and real-time updates.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((s, i) => {
            const Icon = s.Icon
            return (
              <motion.button
                type="button"
                key={s.id}
                onClick={() => handleBookService(s.method)}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative text-left surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#FF5C1A]/50 hover:bg-[#1E1D28] transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#24222D] border border-white/[0.08] group-hover:bg-[#FF5C1A]/15 group-hover:border-[#FF5C1A]/35 transition-colors">
                      <Icon size={19} className="text-[#FF5C1A]" />
                    </div>
                    <span className="font-heading font-black text-3xl leading-none text-white/[0.1] group-hover:text-white/[0.2] transition-colors select-none">
                      {s.id}
                    </span>
                  </div>

                  <div className="inline-block font-body text-[11px] text-white/60 bg-[#24222D] border border-white/[0.08] rounded-full px-3 py-1 mb-3">
                    {s.tag}
                  </div>

                  <h3 className="font-heading font-bold text-lg sm:text-xl text-white mb-2.5 leading-snug">
                    {s.title}
                  </h3>
                  <p className="font-body text-white/50 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between">
                  <span className="label-tag text-white/50 group-hover:text-[#FF5C1A] transition-colors">
                    Book Service
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#24222D] group-hover:bg-[#FF5C1A] flex items-center justify-center transition-colors">
                    <ArrowUpRight size={13} className="text-white/70 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
