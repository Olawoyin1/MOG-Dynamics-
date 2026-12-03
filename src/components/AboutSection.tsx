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
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="section-label"
        >
          <span className="label-tag text-[#FF5C1A]">About Us</span>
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
        <div className="overflow-hidden mb-12 lg:mb-14">
          <motion.h2
            initial={{ y: 72 }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="display-lg text-[#FF5C1A]"
          >
            We move possibilities.
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-body text-white/75 text-base sm:text-lg leading-[1.75] mb-5">
                At MOG DYNAMICS, we are more than just a logistics company. Our commitment to precision and seamless transportation has made us a trusted partner to individuals and businesses across industries.
              </p>
              <p className="font-body text-white/50 text-sm sm:text-base leading-[1.75] mb-8">
                Our experienced specialists deliver tailored import, export, and domestic freight solutions — from personal parcels to enterprise supply chains — powered by technology for full shipment visibility.
              </p>
            </div>

            <div className="surface rounded-2xl p-5 grid grid-cols-3 gap-4">
              {stats.map((s, idx) => (
                <div
                  key={s.label}
                  className={idx > 0 ? 'border-l border-white/[0.08] pl-4' : ''}
                >
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                    {s.value}
                  </div>
                  <div className="font-body text-white/45 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            <div className="surface rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="label-tag text-[#FF5C1A]">Leadership</span>
                <span className="font-body text-[11px] text-white/55 px-3 py-1 rounded-full bg-[#24222D] border border-white/[0.08]">
                  Ikeja, Lagos HQ
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FF5C1A]/15 border border-[#FF5C1A]/30 flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-black text-2xl text-[#FF5C1A]">A</span>
                </div>
                <div>
                  <div className="font-heading font-bold text-lg sm:text-xl text-white leading-tight">
                    Abiola Samson DaSilva
                  </div>
                  <div className="font-body text-white/50 text-sm mt-1">
                    Founder &amp; Managing Director, MOG Dynamics Logistics Ltd
                  </div>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {pillars.map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  className="surface rounded-2xl p-5 hover:border-white/[0.18] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#24222D] border border-white/[0.08] group-hover:bg-[#FF5C1A]/15 group-hover:border-[#FF5C1A]/30 flex items-center justify-center mb-4 transition-colors">
                    <Icon size={17} className="text-[#FF5C1A]" />
                  </div>
                  <div className="font-heading font-semibold text-white text-base mb-1.5">
                    {title}
                  </div>
                  <div className="font-body text-white/50 text-xs sm:text-sm leading-relaxed">
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
