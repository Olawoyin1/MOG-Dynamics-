import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const reasons = [
  {
    num: '01',
    title: 'Fast Worldwide Delivery',
    body: 'Optimised air, sea, and road freight routes engineered to get your cargo to destination on schedule.',
  },
  {
    num: '02',
    title: 'Safety & Compliance',
    body: 'Strict international customs and freight standards so every shipment stays protected from pickup to handoff.',
  },
  {
    num: '03',
    title: 'Reliable Carrier Network',
    body: 'Direct partnerships with DHL, UPS, FedEx, and ARAMEX for global coverage and predictable transit.',
  },
  {
    num: '04',
    title: 'Cost-Effective Logistics',
    body: 'Transparent rates across every mode with smart cargo consolidation for businesses of any size.',
  },
]

export default function WhyChooseSection() {
  const navigate = useNavigate()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section ref={ref} className="bg-[#121117] section-gap overflow-hidden">
      <div className="container-wide">
        {/* Minimal Editorial Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="section-label"
          >
            <span className="label-tag text-[#F59E0B]">Why MOG Dynamics</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="display-lg text-white"
          >
            The choice that <span className="text-[#F59E0B]">moves business.</span>
          </motion.h2>
        </div>

        {/* Clean 2x2 Minimal Grid — No cards, no borders, no clutter */}
        <div className="grid sm:grid-cols-2 gap-x-14 gap-y-12 py-12 border-t border-b border-white/[0.08]">
          {reasons.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 + i * 0.06 }}
              className="flex flex-col gap-2.5 max-w-md"
            >
              <span className="font-heading font-bold text-xs tracking-widest text-[#F59E0B]">
                {r.num}
              </span>
              <h3 className="font-heading font-bold text-xl text-white">
                {r.title}
              </h3>
              <p className="font-body text-white/55 text-sm sm:text-base leading-relaxed">
                {r.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quiet Single-Line Coverage Strip */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body text-white/45 text-sm">
            Operating across West Africa, UK &amp; Europe, Middle East, North America, and Asia Pacific.
          </p>
          <button
            type="button"
            onClick={() => navigate('/booking')}
            className="inline-flex items-center gap-2 font-heading font-semibold text-sm text-[#F59E0B] hover:text-[#FBBF24] transition-colors self-start sm:self-auto"
          >
            Book a shipment <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  )
}
