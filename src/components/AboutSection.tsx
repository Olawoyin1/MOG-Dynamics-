import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Globe2, Cpu, Users, ShieldCheck } from 'lucide-react'

const pillars = [
  {
    Icon: Globe2,
    title: 'Global Reach',
    desc: 'Established air and ocean freight corridors across 50+ countries.',
  },
  {
    Icon: Cpu,
    title: 'Tech-Driven',
    desc: 'Real-time milestone tracking and intelligent route optimisation.',
  },
  {
    Icon: Users,
    title: 'Dedicated Team',
    desc: 'Tailored logistics coordination for individuals and enterprises.',
  },
  {
    Icon: ShieldCheck,
    title: 'Trusted Network',
    desc: 'Seamless fulfillment backed by DHL, UPS, FedEx & ARAMEX.',
  },
]

const stats = [
  { value: '50+', label: 'Countries Served' },
  { value: '99.4%', label: 'Safe Arrival Rate' },
  { value: '24/7', label: 'Dispatch Support' },
]

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="about" ref={ref} className="bg-[#16151D] section-gap overflow-hidden">
      <div className="container-wide">
        {/* Top Editorial Split: Headline + Narrative & Leadership Attribution */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45 }}
              className="section-label"
            >
              <span className="label-tag text-[#F59E0B]">About Us</span>
            </motion.div>

            <div className="overflow-hidden mb-1">
              <motion.h2
                initial={{ y: 72 }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="display-lg text-white"
              >
                We move more than cargo.
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: 72 }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="display-lg text-[#F59E0B]"
              >
                We move possibilities.
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <p className="font-body text-white/70 text-base leading-[1.75] mb-6">
              At MOG DYNAMICS, our commitment to precision and seamless transportation has made us a trusted freight partner — from personal parcels to enterprise supply chains powered by real-time visibility.
            </p>

            {/* Clean inline leadership attribution (no boxed card) */}
            <div className="flex items-center gap-3.5 pt-4 border-t border-white/[0.07]">
              <div className="w-10 h-10 rounded-full bg-[#F59E0B] flex items-center justify-center flex-shrink-0">
                <span className="font-heading font-black text-sm text-[#121117]">A</span>
              </div>
              <div>
                <div className="font-heading font-bold text-white text-sm leading-tight">
                  Abiola Samson DaSilva
                </div>
                <div className="font-body text-white/45 text-xs mt-0.5">
                  Founder &amp; Managing Director · Ikeja, Lagos HQ
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Open Typographic Metrics Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="grid grid-cols-3 gap-6 sm:gap-10 py-10 border-b border-white/[0.08]"
        >
          {stats.map(s => (
            <div key={s.label}>
              <div className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                {s.value}
              </div>
              <div className="font-body text-white/50 text-xs sm:text-sm mt-1.5">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Clean Borderless 4-Column Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-10"
        >
          {pillars.map(({ Icon, title, desc }) => (
            <div key={title} className="group">
              <div className="mb-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F59E0B]/12 text-[#F59E0B]">
                <Icon size={17} />
              </div>
              <h3 className="font-heading font-bold text-white text-base mb-1.5">
                {title}
              </h3>
              <p className="font-body text-white/50 text-sm leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
