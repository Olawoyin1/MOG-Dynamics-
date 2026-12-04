import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ArrowUpRight } from 'lucide-react'

const info = [
  {
    Icon: MapPin,
    label: 'Address',
    value: '4, Kolawole Odunsi, Off Unity Road, Ikeja, Lagos, Nigeria',
    href: 'https://maps.google.com/?q=4+Kolawole+Odunsi+Ikeja+Lagos+Nigeria',
  },
  {
    Icon: Phone,
    label: 'Phone',
    value: '+234 803 915 7772',
    href: 'tel:+2348039157772',
  },
  {
    Icon: Mail,
    label: 'Email',
    value: 'info@mogdynamics.com',
    href: 'mailto:info@mogdynamics.com',
  },
  {
    Icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat · 8:00 AM – 5:00 PM',
    href: null,
  },
]

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  req = false,
  rows,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
  req?: boolean
  rows?: number
}) {
  const cls =
    'w-full bg-[#121117] border border-white/[0.09] rounded-xl px-4 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors'
  return (
    <div>
      <label className="font-body text-white/60 text-xs mb-1.5 block">
        {label}
        {req && <span className="text-[#F59E0B] ml-1">*</span>}
      </label>
      {rows ? (
        <textarea
          rows={rows}
          required={req}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={cls + ' resize-none'}
        />
      ) : (
        <input
          type={type}
          required={req}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={cls}
        />
      )}
    </div>
  )
}

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" ref={ref} className="bg-[#121117] section-gap overflow-hidden">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-label"
        >
          <span className="label-tag text-[#F59E0B]">Contact</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7 overflow-hidden">
            <motion.h2
              initial={{ y: 64 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="display-lg text-white"
            >
              Let's move your
            </motion.h2>
            <motion.h2
              initial={{ y: 64 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="display-lg text-[#F59E0B]"
            >
              cargo together.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.24 }}
            className="lg:col-span-5"
          >
            <p className="font-body text-white/50 text-sm sm:text-base leading-relaxed">
              Reach out to our operations desk for freight quotes, customs consultation, or shipment support.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-5 flex flex-col gap-3.5"
          >
            {info.map(({ Icon, label, value, href }) => {
              const inner = (
                <div className="flex gap-3.5 items-start">
                  <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center bg-[#24222D] border border-white/[0.08]">
                    <Icon size={15} className="text-[#F59E0B]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="label-tag text-white/40 mb-0.5">{label}</div>
                    <div className="font-heading font-semibold text-white text-sm leading-snug break-words">
                      {value}
                    </div>
                  </div>
                  {href && (
                    <ArrowUpRight
                      size={14}
                      className="text-white/35 group-hover:text-[#F59E0B] transition-colors flex-shrink-0 mt-1"
                    />
                  )}
                </div>
              )

              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group surface rounded-2xl p-4 sm:p-5 hover:border-white/[0.2] transition-colors"
                >
                  {inner}
                </a>
              ) : (
                <div key={label} className="surface rounded-2xl p-4 sm:p-5">
                  {inner}
                </div>
              )
            })}

            <a
              href="https://maps.google.com/?q=4+Kolawole+Odunsi+Ikeja+Lagos+Nigeria"
              target="_blank"
              rel="noreferrer"
              className="group surface rounded-2xl overflow-hidden flex-1 min-h-[168px] relative flex flex-col items-center justify-center p-5 hover:border-[#F59E0B]/50 transition-colors"
            >
              <div className="flex flex-col items-center text-center gap-2">
                <div className="relative">
                  <span className="absolute inset-0 rounded-full bg-[#F59E0B]/35 animate-ping" />
                  <div className="relative w-10 h-10 rounded-full bg-[#F59E0B] flex items-center justify-center">
                    <MapPin size={17} className="text-[#121117]" />
                  </div>
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm">
                    MOG Dynamics Hub
                  </div>
                  <div className="font-body text-white/50 text-xs">
                    Ikeja, Lagos · 6.6018° N, 3.3515° E
                  </div>
                </div>
                <span className="label-tag text-[#FACC15] opacity-85 group-hover:opacity-100 inline-flex items-center gap-1 mt-1">
                  Open in Maps <ArrowUpRight size={11} />
                </span>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="lg:col-span-7"
          >
            {sent ? (
              <div className="surface rounded-2xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[360px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-14 h-14 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center mb-5"
                >
                  <CheckCircle2 size={28} className="text-[#F59E0B]" />
                </motion.div>
                <h3 className="font-heading font-bold text-2xl text-white mb-2">Message Sent</h3>
                <p className="font-body text-white/55 leading-relaxed mb-6 text-sm max-w-sm">
                  Thanks for reaching out, <strong className="text-white">{form.name}</strong>. Our Lagos operations team will respond within 24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn-ghost text-sm"
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', subject: '', message: '' })
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={e => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="surface rounded-2xl p-6 sm:p-8 flex flex-col gap-5 h-full justify-between"
              >
                <div className="flex flex-col gap-5">
                  <h3 className="font-heading font-bold text-xl text-white">Send a Message</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field
                      label="Your Name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={v => setForm({ ...form, name: v })}
                      req
                    />
                    <Field
                      label="Email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={v => setForm({ ...form, email: v })}
                      type="email"
                      req
                    />
                  </div>
                  <Field
                    label="Subject"
                    placeholder="Air freight quote · Lagos to London"
                    value={form.subject}
                    onChange={v => setForm({ ...form, subject: v })}
                  />
                  <Field
                    label="Message"
                    placeholder="Tell us about your shipment weight, route, or enquiry…"
                    value={form.message}
                    onChange={v => setForm({ ...form, message: v })}
                    rows={5}
                    req
                  />
                </div>

                <div className="pt-2">
                  <button type="submit" className="btn btn-primary px-7 py-3">
                    Send Message <Send size={14} />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
