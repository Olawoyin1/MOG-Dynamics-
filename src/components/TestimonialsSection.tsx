import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShoppingBag, Factory, HeartPulse, Briefcase, Mail, CheckCircle2, ArrowRight } from 'lucide-react'
import { Input } from './ui/input'
import { Label } from './ui/label'

type PartnerId = 'dhl' | 'ups' | 'aramex' | 'fedex'

const partners: { id: PartnerId; name: string }[] = [
  { id: 'dhl', name: 'DHL' },
  { id: 'ups', name: 'UPS' },
  { id: 'fedex', name: 'FedEx' },
  { id: 'aramex', name: 'Aramex' },
]

const marqueeItems = [...partners, ...partners, ...partners, ...partners]

function PartnerLogo({ id }: { id: PartnerId }) {
  if (id === 'dhl') {
    return (
      <svg viewBox="0 0 132 32" fill="none" className="h-7 w-auto" aria-label="DHL">
        <rect x="0" y="11" width="16" height="2" fill="currentColor" opacity="0.5" />
        <rect x="0" y="15" width="13" height="2" fill="currentColor" opacity="0.5" />
        <rect x="0" y="19" width="10" height="2" fill="currentColor" opacity="0.5" />
        <text
          x="22"
          y="23"
          fill="currentColor"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="22"
          letterSpacing="-0.03em"
        >
          DHL
        </text>
        <rect x="74" y="11" width="16" height="2" fill="#F59E0B" opacity="0.9" />
        <rect x="77" y="15" width="13" height="2" fill="#F59E0B" opacity="0.9" />
        <rect x="80" y="19" width="10" height="2" fill="#F59E0B" opacity="0.9" />
      </svg>
    )
  }

  if (id === 'ups') {
    return (
      <svg viewBox="0 0 96 34" fill="none" className="h-8 w-auto" aria-label="UPS">
        <path
          d="M6 5.5 C12 3.5 22 3.5 28 5.5 V17.5 C28 24.5 20.5 28.5 17 30 C13.5 28.5 6 24.5 6 17.5 V5.5 Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
        />
        <path d="M6 10.5 C14 8.5 21 8.5 28 10.5" stroke="#F59E0B" strokeWidth="1.6" />
        <text
          x="10"
          y="22.5"
          fill="currentColor"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="800"
          fontSize="10"
          letterSpacing="-0.02em"
        >
          ups
        </text>
        <text
          x="36"
          y="22"
          fill="currentColor"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="700"
          fontSize="16"
          letterSpacing="-0.02em"
          opacity="0.85"
        >
          UPS
        </text>
      </svg>
    )
  }

  if (id === 'fedex') {
    return (
      <svg viewBox="0 0 112 32" fill="none" className="h-7 w-auto" aria-label="FedEx">
        <text
          x="4"
          y="23"
          fontFamily="Bricolage Grotesque, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="-0.04em"
        >
          <tspan fill="currentColor">Fed</tspan>
          <tspan fill="#F59E0B">Ex</tspan>
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 124 32" fill="none" className="h-7 w-auto" aria-label="Aramex">
      <circle cx="9" cy="17" r="3.5" fill="#F59E0B" />
      <text
        x="18"
        y="22"
        fill="currentColor"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontWeight="700"
        fontSize="19"
        letterSpacing="-0.03em"
      >
        aramex
      </text>
    </svg>
  )
}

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
          <span className="label-tag text-[#F59E0B]">Partners &amp; Sectors</span>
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
              className="display-lg text-[#F59E0B]"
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

      {/* Clean borderless carrier logo marquee with faint edge fades */}
      <div className="container-wide mb-14">
        <div className="relative overflow-hidden py-5">
          {/* Left faint fade */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 flex">
            <div className="w-4 marquee-fade-100" />
            <div className="w-3 marquee-fade-85" />
            <div className="w-3 marquee-fade-65" />
            <div className="w-3 marquee-fade-45" />
            <div className="w-3 marquee-fade-25" />
            <div className="w-3 marquee-fade-10" />
          </div>

          {/* Right faint fade */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 flex">
            <div className="w-3 marquee-fade-10" />
            <div className="w-3 marquee-fade-25" />
            <div className="w-3 marquee-fade-45" />
            <div className="w-3 marquee-fade-65" />
            <div className="w-3 marquee-fade-85" />
            <div className="w-4 marquee-fade-100" />
          </div>

          <div className="flex" style={{ width: 'max-content' }}>
            <div className="marquee-track flex items-center gap-14 sm:gap-20 px-10">
              {marqueeItems.map((p, i) => (
                <div
                  key={`${p.id}-${i}`}
                  title={p.name}
                  className="flex-shrink-0 text-white/60 hover:text-white transition-colors duration-200 flex items-center"
                >
                  <PartnerLogo id={p.id} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-wide">
        <div className="border-t border-white/[0.08] pt-12 lg:pt-14 grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Industries We Move — Open Editorial 2x2 Grid (no boxes/cards) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="label-tag text-[#F59E0B] mb-7">Industries We Move</div>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              {sectors.map(({ Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <Icon size={18} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-white text-base mb-1">
                      {title}
                    </h3>
                    <p className="font-body text-white/55 text-xs sm:text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Shipped With Us Recently? — Clean Divider Column (no boxed card) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.28 }}
            className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-10 flex flex-col justify-between"
          >
            {storySent ? (
              <div className="py-4">
                <div className="flex items-center gap-2.5 text-[#F59E0B] mb-3">
                  <CheckCircle2 size={20} />
                  <span className="font-heading font-bold text-lg text-white">
                    Thank you for sharing!
                  </span>
                </div>
                <p className="font-body text-white/55 text-sm leading-relaxed mb-5">
                  We appreciate your feedback on shipping with MOG Dynamics.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStorySent(false)
                    setFeedbackOpen(false)
                    setStory({ name: '', company: '', note: '' })
                  }}
                  className="btn btn-ghost text-xs px-5 py-2.5"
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
                className="flex flex-col gap-3.5"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="label-tag text-[#F59E0B]">Share Feedback</span>
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(false)}
                    className="font-body text-xs text-white/50 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="story-name">Your Name</Label>
                    <Input
                      id="story-name"
                      required
                      placeholder="Your name"
                      value={story.name}
                      onChange={e => setStory({ ...story, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="story-company">Company</Label>
                    <Input
                      id="story-company"
                      placeholder="Optional"
                      value={story.company}
                      onChange={e => setStory({ ...story, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="story-note">Delivery Experience</Label>
                  <textarea
                    id="story-note"
                    required
                    rows={3}
                    placeholder="How was your shipment experience?"
                    value={story.note}
                    onChange={e => setStory({ ...story, note: e.target.value })}
                    className="w-full rounded-lg border border-white/[0.1] bg-[#1A1922] px-3.5 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B]/75 resize-none transition-colors"
                  />
                </div>

                <button type="submit" className="btn btn-primary text-xs px-6 py-3 self-start">
                  Submit Feedback <ArrowRight size={13} />
                </button>
              </form>
            ) : (
              <div>
                <div className="label-tag text-[#F59E0B] mb-3">Client Stories</div>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mb-2.5">
                  Shipped with us recently?
                </h3>
                <p className="font-body text-white/55 text-sm leading-relaxed mb-6">
                  We are curating verified client stories across West Africa and global corridors. Share your delivery experience directly with our team.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(true)}
                    className="btn btn-primary text-xs px-5 py-2.5"
                  >
                    Share Your Experience
                  </button>
                  <a
                    href="mailto:info@mogdynamics.com?subject=Client%20Feedback"
                    className="inline-flex items-center gap-1.5 font-body text-xs text-white/65 hover:text-[#F59E0B] transition-colors px-2 py-2"
                  >
                    <Mail size={13} className="text-[#F59E0B]" />
                    <span>info@mogdynamics.com</span>
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
