import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { UserPlus, ClipboardList, PackageCheck, Navigation, ArrowRight } from 'lucide-react'

const steps = [
  {
    n: '01',
    Icon: UserPlus,
    title: 'Create Account',
    body: 'Register with MOG Dynamics to access our full suite of logistics tools and automated tracking alerts.',
  },
  {
    n: '02',
    Icon: ClipboardList,
    title: 'Place Order',
    body: 'Provide sender, receiver, cargo specs, and select air, sea, or local road freight in minutes.',
  },
  {
    n: '03',
    Icon: PackageCheck,
    title: 'We Collect It',
    body: 'Our dispatch team picks up from your doorstep and handles protective packaging, labelling, and customs docs.',
  },
  {
    n: '04',
    Icon: Navigation,
    title: 'We Deliver',
    body: 'Your cargo moves across our global carrier network with live status updates straight to destination.',
  },
]

export default function ProcessSection() {
  const navigate = useNavigate()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineWidth = useTransform(scrollYProgress, [0.12, 0.78], ['0%', '100%'])

  return (
    <section ref={ref} className="bg-[#16151D] section-gap overflow-hidden">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-label"
        >
          <span className="label-tag text-[#F59E0B]">How It Works</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7 overflow-hidden">
            <motion.h2
              initial={{ y: 72 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="display-lg text-white"
            >
              From pickup
            </motion.h2>
            <motion.h2
              initial={{ y: 72 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="display-lg text-[#F59E0B]"
            >
              to destination.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.24 }}
            className="lg:col-span-5"
          >
            <p className="font-body text-white/50 text-sm sm:text-base leading-relaxed">
              Every shipment follows a proven four-stage pipeline — engineered for predictability from first-mile pickup to final delivery.
            </p>
          </motion.div>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-white/[0.09]">
            <motion.div className="h-full bg-[#F59E0B]" style={{ width: lineWidth }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => {
              const Icon = s.Icon
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 28 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative lg:pt-12"
                >
                  <div className="hidden lg:flex absolute top-5 left-6 w-4 h-4 -translate-y-1/2 items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] ring-4 ring-[#16151D]" />
                  </div>

                  <div className="surface rounded-2xl p-6 h-full hover:border-white/[0.18] transition-colors flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center">
                          <Icon size={17} className="text-[#F59E0B]" />
                        </div>
                        <span className="font-heading font-black text-2xl text-white/[0.14] select-none">
                          {s.n}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-lg text-white mb-2">
                        {s.title}
                      </h3>
                      <p className="font-body text-white/50 text-sm leading-relaxed">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45 }}
          className="mt-12 flex justify-center"
        >
          <button
            type="button"
            className="btn btn-primary px-7 py-3"
            onClick={() => navigate('/booking')}
          >
            Book a Shipment <ArrowRight size={15} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
