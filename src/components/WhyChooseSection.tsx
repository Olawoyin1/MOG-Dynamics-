import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Shield, Network, TrendingDown, Plane, Ship } from 'lucide-react'

const reasons = [
  {
    Icon: Zap,
    title: 'Fast Worldwide Delivery',
    body: 'Optimised global freight routes ensure your shipments reach destinations through the fastest available channels — by air, sea, or road.',
  },
  {
    Icon: Shield,
    title: 'Safety & Compliance',
    body: 'We adhere strictly to international freight regulations and customs compliance standards so your cargo stays protected at every stage.',
  },
  {
    Icon: Network,
    title: 'Reliable Shipping Network',
    body: 'Backed by strategic partnerships with DHL, UPS, FedEx, and ARAMEX for broad global reach and dependable transit schedules.',
  },
  {
    Icon: TrendingDown,
    title: 'Cost-Effective Logistics',
    body: 'Competitive rates across every freight mode, with smart cargo consolidation options that scale for startups and enterprises alike.',
  },
]

const corridors = [
  { route: 'Lagos ↔ London & Europe', mode: 'Air / Sea', eta: '2–4 days air' },
  { route: 'Lagos ↔ Dubai & Middle East', mode: 'Air Freight', eta: '2–3 days air' },
  { route: 'Lagos ↔ North America', mode: 'Express Air', eta: '3–5 days air' },
  { route: 'Lagos ↔ Guangzhou & Asia', mode: 'Air / FCL', eta: '4–6 days air' },
]

const regions = [
  'West Africa',
  'East Africa',
  'Europe',
  'Middle East',
  'North America',
  'Asia Pacific',
  'South America',
  'UK & Ireland',
]

export default function WhyChooseSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section ref={ref} className="bg-[#121117] section-gap overflow-hidden">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-label"
        >
          <span className="label-tag text-[#FF5C1A]">Why MOG Dynamics</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="overflow-hidden mb-1">
              <motion.h2
                initial={{ y: 72 }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="display-lg text-white"
              >
                The choice that
              </motion.h2>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h2
                initial={{ y: 72 }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="display-lg text-[#FF5C1A]"
              >
                moves business.
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-body text-white/55 text-sm sm:text-base leading-[1.8] mb-8"
            >
              MOG Dynamics combines global carrier reach, Nigerian customs expertise, and modern tracking technology to keep your supply chain moving without friction.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="surface rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="label-tag text-[#FF5C1A]">Active Trade Corridors</span>
                <span className="inline-flex items-center gap-1.5 font-body text-[11px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Operational
                </span>
              </div>

              <div className="flex flex-col gap-2.5 mb-6">
                {corridors.map(c => (
                  <div
                    key={c.route}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#22202B] border border-white/[0.06]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {c.mode.includes('Sea') || c.mode.includes('FCL') ? (
                        <Ship size={14} className="text-[#FF5C1A] flex-shrink-0" />
                      ) : (
                        <Plane size={14} className="text-[#FF5C1A] flex-shrink-0" />
                      )}
                      <span className="font-heading font-semibold text-white text-xs sm:text-sm truncate">
                        {c.route}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="hidden sm:inline font-body text-[11px] text-white/45">
                        {c.mode}
                      </span>
                      <span className="font-body text-[11px] text-[#FF8A50] bg-[#FF5C1A]/15 border border-[#FF5C1A]/25 rounded-full px-2.5 py-0.5">
                        {c.eta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="label-tag text-white/40 mb-3">Coverage Regions</div>
              <div className="flex flex-wrap gap-2">
                {regions.map(r => (
                  <span
                    key={r}
                    className="font-body text-xs text-white/65 bg-[#24222D] border border-white/[0.08] rounded-full px-3 py-1"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            {reasons.map((r, i) => {
              const Icon = r.Icon
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="surface rounded-2xl p-6 group hover:border-white/[0.18] transition-colors"
                >
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center bg-[#24222D] border border-white/[0.08] group-hover:bg-[#FF5C1A]/15 group-hover:border-[#FF5C1A]/30 transition-colors">
                      <Icon
                        size={17}
                        className="text-white/70 group-hover:text-[#FF5C1A] transition-colors"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-white text-base mb-1.5">
                        {r.title}
                      </h3>
                      <p className="font-body text-white/50 text-sm leading-relaxed">
                        {r.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
