import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShoppingBag, Factory, HeartPulse, Briefcase, MessageSquarePlus, Mail, CheckCircle2 } from 'lucide-react'

const partners = [
  { name: 'DHL',    sub: 'Express Global',  textColor: '#FFCC00', bg: '#B91C1C' },
  { name: 'UPS',    sub: 'Worldwide Air',   textColor: '#2B170E', bg: '#EAB308' },
  { name: 'ARAMEX', sub: 'MENA & Africa',   textColor: '#FFFFFF', bg: '#DC2626' },
  { name: 'FedEx',  sub: 'Priority Cargo',  textColor: '#FF7A2F', bg: '#3B0764' },
]

const marqueeItems = [...partners, ...partners, ...partners, ...partners]

const sectors = [
  { Icon: ShoppingBag, title: 'E-Commerce & Retail',  desc: 'Inventory replenishment and doorstep fulfillment.' },
  { Icon: Factory,     title: 'Industrial & Trade',   desc: 'Heavy machinery parts, FCL/LCL commercial freight.' },
  { Icon: HeartPulse,  title: 'Medical & Delicate',   desc: 'Priority air cargo with priority customs handling.' },
  { Icon: Briefcase,   title: 'Corporate & Personal', desc: 'Documents, relocations, and bespoke air parcels.' },
]

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [storySent, setStorySent] = useState(false)
  const [story, setStory] = useState({ name: '', company: '', note: '' })

  return (
    <section ref={ref} className="bg-[#121117] section-gap overflow-hidden">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-label"
        >
          <span className="label-tag text-[#FF5C1A]">Partners &amp; Sectors</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ y: 64 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="display-lg text-white"
            >
              Trusted by
            </motion.h2>
            <motion.h2
              initial={{ y: 64 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="display-lg text-[#FF5C1A]"
            >
              world-class carriers.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.24 }}
            className="lg:col-span-5"
          >
            <p className="font-body text-white/50 text-sm sm:text-base leading-relaxed">
              MOG Dynamics integrates with leading international carrier networks to guarantee predictable transit times and seamless last-mile handoffs.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Flat horizontal carrier marquee */}
      <div className="container-wide mb-14">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#16151D] py-5">
          <div className="flex" style={{ width: 'max-content' }}>
            <div className="marquee-track flex gap-4 px-4">
              {marqueeItems.map((p, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 h-16 px-7 rounded-2xl flex items-center gap-3.5 border border-white/10"
                  style={{ background: p.bg, minWidth: 185 }}
                >
                  <span
                    className="font-heading font-black text-lg tracking-tight"
                    style={{ color: p.textColor }}
                  >
                    {p.name}
                  </span>
                  <span
                    className="font-body text-[11px] opacity-85 border-l pl-3"
                    style={{ color: p.textColor, borderColor: 'rgba(255,255,255,0.22)' }}
                  >
                    {p.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.28 }}
            className="lg:col-span-7 surface rounded-2xl p-6 sm:p-8"
          >
            <div className="label-tag text-[#FF5C1A] mb-5">Industries We Move</div>
            <div className="grid sm:grid-cols-2 gap-4">
              {sectors.map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl p-4 bg-[#22202B] border border-white/[0.06] flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#FF5C1A]/15 border border-[#FF5C1A]/25 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-[#FF5C1A]" />
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-white text-sm mb-1">
                      {title}
                    </div>
                    <div className="font-body text-white/50 text-xs leading-relaxed">
                      {desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.36 }}
            className="lg:col-span-5 surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            {storySent ? (
              <div className="my-auto text-center py-6">
                <div className="w-12 h-12 rounded-full bg-[#FF5C1A]/15 border border-[#FF5C1A]/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={22} className="text-[#FF5C1A]" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-1.5">
                  Thank you for sharing!
                </h3>
                <p className="font-body text-white/55 text-sm mb-5">
                  We appreciate your feedback on shipping with MOG Dynamics.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStorySent(false)
                    setFeedbackOpen(false)
                    setStory({ name: '', company: '', note: '' })
                  }}
                  className="btn btn-ghost text-xs"
                >
                  Done
                </button>
              </div>
            ) : feedbackOpen ? (
              <form
                onSubmit={e => {
                  e.preventDefault()
                  setStorySent(true)
                }}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="label-tag text-[#FF5C1A]">Share Feedback</span>
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(false)}
                    className="font-body text-xs text-white/50 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
                <input
                  required
                  placeholder="Your name"
                  value={story.name}
                  onChange={e => setStory({ ...story, name: e.target.value })}
                  className="w-full bg-[#121117] border border-white/[0.09] rounded-xl px-3.5 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF5C1A]"
                />
                <input
                  placeholder="Company (optional)"
                  value={story.company}
                  onChange={e => setStory({ ...story, company: e.target.value })}
                  className="w-full bg-[#121117] border border-white/[0.09] rounded-xl px-3.5 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF5C1A]"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="How was your shipment experience?"
                  value={story.note}
                  onChange={e => setStory({ ...story, note: e.target.value })}
                  className="w-full bg-[#121117] border border-white/[0.09] rounded-xl px-3.5 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF5C1A] resize-none"
                />
                <button type="submit" className="btn btn-primary text-xs w-full">
                  Submit Feedback
                </button>
              </form>
            ) : (
              <>
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#24222D] border border-white/[0.08] flex items-center justify-center mb-5">
                    <MessageSquarePlus size={18} className="text-[#FF5C1A]" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white mb-2.5">
                    Shipped with us recently?
                  </h3>
                  <p className="font-body text-white/50 text-sm leading-relaxed mb-6">
                    We are curating verified client stories across West Africa and global corridors. Share your delivery experience directly with our team.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(true)}
                    className="btn btn-primary text-xs px-5 py-2.5"
                  >
                    Share Your Experience
                  </button>
                  <a
                    href="mailto:info@mogdynamics.com?subject=Client%20Feedback"
                    className="btn btn-ghost text-xs px-5 py-2.5"
                  >
                    <Mail size={13} /> info@mogdynamics.com
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
