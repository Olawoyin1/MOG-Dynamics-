import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { Input } from './ui/input'
import { Label } from './ui/label'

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

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="bg-[#121117] pt-14 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
      <div className="container-wide">
        {/* Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="section-label mb-3">
              <span className="label-tag text-[#F59E0B]">Contact</span>
            </div>
            <h1 className="display-lg text-white">
              Let&apos;s move your <span className="text-[#F59E0B]">cargo together.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <p className="font-body text-white/55 text-sm sm:text-base leading-relaxed">
              Reach out to our operations desk for freight quotes, customs consultation, or shipment support.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Clean Borderless Info List + Live Map Background */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="divide-y divide-white/[0.08]">
              {info.map(({ Icon, label, value, href }) => {
                const row = (
                  <div className="flex items-start justify-between gap-4 py-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <Icon size={16} className="text-[#F59E0B] flex-shrink-0 mt-1" />
                      <div className="min-w-0">
                        <div className="label-tag text-white/45 mb-1">{label}</div>
                        <div className="font-heading font-semibold text-white text-sm leading-snug break-words">
                          {value}
                        </div>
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
                    className="group block hover:opacity-90 transition-opacity first:pt-0"
                  >
                    {row}
                  </a>
                ) : (
                  <div key={label}>{row}</div>
                )
              })}
            </div>

            {/* Real Embedded Map Background */}
            <div className="relative rounded-2xl overflow-hidden bg-[#16151D] h-64 sm:h-72">
              <iframe
                title="MOG Dynamics Ikeja Hub Map"
                src="https://maps.google.com/maps?q=4%20Kolawole%20Odunsi,%20Ikeja,%20Lagos,%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="contact-map-frame absolute inset-0 w-full h-full border-0"
              />

              {/* Compact Top-Right External Maps Pill */}
              <a
                href="https://maps.google.com/?q=4+Kolawole+Odunsi+Ikeja+Lagos+Nigeria"
                target="_blank"
                rel="noreferrer"
                className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] text-[#121117] font-heading font-semibold text-[11px] px-3 py-1.5 transition-colors"
              >
                Open in Maps <ArrowUpRight size={12} />
              </a>

              {/* Minimal Bottom-Left Hub Pin Badge */}
              <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-2.5 rounded-xl bg-[#16151D]/95 border border-white/[0.1] px-3.5 py-2">
                <div className="w-7 h-7 rounded-full bg-[#F59E0B] flex items-center justify-center flex-shrink-0">
                  <MapPin size={13} className="text-[#121117]" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-xs">MOG Dynamics Hub</div>
                  <div className="font-body text-white/55 text-[11px]">Ikeja, Lagos</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Minimal Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="lg:col-span-7"
          >
            {sent ? (
              <div className="rounded-2xl bg-[#16151D] border border-white/[0.07] p-10 flex flex-col items-center justify-center text-center min-h-[420px]">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-14 h-14 rounded-full bg-[#F59E0B]/15 flex items-center justify-center mb-5"
                >
                  <CheckCircle2 size={28} className="text-[#F59E0B]" />
                </motion.div>
                <h2 className="font-heading font-bold text-2xl text-white mb-2">Message Sent</h2>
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
                className="rounded-2xl bg-[#16151D] border border-white/[0.07] p-6 sm:p-8 flex flex-col gap-5"
              >
                <div className="pb-4 border-b border-white/[0.07]">
                  <h2 className="font-heading font-bold text-xl text-white">Send a Message</h2>
                  <p className="font-body text-white/45 text-xs mt-1">
                    Our dispatch coordinators typically reply within a few business hours.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">
                      Your Name<span className="text-[#F59E0B] ml-1">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email">
                      Email<span className="text-[#F59E0B] ml-1">*</span>
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    placeholder="Air freight quote · Lagos to London"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-message">
                    Message<span className="text-[#F59E0B] ml-1">*</span>
                  </Label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Tell us about your shipment weight, route, or enquiry…"
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-lg border border-white/[0.1] bg-[#1A1922] px-3.5 py-2.5 font-body text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#F59E0B]/75 transition-colors resize-none"
                  />
                </div>

                <div className="pt-1">
                  <button type="submit" className="btn btn-primary px-7 py-3 text-sm font-semibold">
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
