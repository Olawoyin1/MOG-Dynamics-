import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  AlertCircle,
  Plane,
  Ship,
  Truck,
  ArrowRight,
  Package,
  ShieldCheck,
  Clock,
} from 'lucide-react'
import type { ShippingMethodId } from './ServicesSection'

const methods: {
  id: ShippingMethodId
  label: string
  note: string
  eta: string
  Icon: typeof Plane
}[] = [
  { id: 'air',  label: 'Air Freight',          note: 'Express international',     eta: '2–5 business days', Icon: Plane },
  { id: 'sea',  label: 'Sea Freight',           note: 'Bulk FCL & LCL ocean',     eta: '3–6 weeks',         Icon: Ship },
  { id: 'road', label: 'Road / Local Delivery', note: 'Lagos & interstate',       eta: 'Same / Next day',   Icon: Truck },
]

const cargoTypes = [
  'General Cargo',
  'Electronics',
  'Fashion & Textiles',
  'Food & Perishables',
  'Industrial Equipment',
  'Vehicles',
  'Documents',
  'Other',
]

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  req = false,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
  req?: boolean
}) {
  return (
    <div>
      <label className="font-body text-white/60 text-xs mb-1.5 block">
        {label}
        {req && <span className="text-[#F59E0B] ml-1">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-[#121117] border border-white/[0.08] rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors"
      />
    </div>
  )
}

interface BookingSectionProps {
  preselectedMethod?: ShippingMethodId
}

export default function BookingSection({ preselectedMethod }: BookingSectionProps) {
  const [done, setDone] = useState(false)
  const [refCode, setRefCode] = useState('')
  const [error, setError] = useState('')

  const [sender, setSender] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    address: '',
  })
  const [receiver, setReceiver] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    address: '',
  })
  const [cargo, setCargo] = useState({
    type: 'General Cargo',
    weight: '',
    l: '',
    w: '',
    h: '',
    method: (preselectedMethod ?? 'air') as ShippingMethodId,
    notes: '',
  })

  useEffect(() => {
    if (preselectedMethod) {
      setCargo(prev => ({ ...prev, method: preselectedMethod }))
    }
  }, [preselectedMethod])

  const selectedMethodObj = methods.find(m => m.id === cargo.method) ?? methods[0]
  const MethodIcon = selectedMethodObj.Icon

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!sender.name.trim() || !sender.phone.trim() || !sender.address.trim()) {
      setError('Please enter sender full name, phone number, and pickup address.')
      return
    }
    if (
      !receiver.name.trim() ||
      !receiver.phone.trim() ||
      !receiver.country.trim() ||
      !receiver.address.trim()
    ) {
      setError('Please enter receiver name, phone, destination country, and delivery address.')
      return
    }

    const num = Math.floor(1000 + Math.random() * 9000)
    setRefCode(`MOG-REQ-${num}`)
    setDone(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setDone(false)
    setError('')
    setRefCode('')
    setSender({ name: '', company: '', email: '', phone: '', address: '' })
    setReceiver({ name: '', email: '', phone: '', country: '', address: '' })
    setCargo({
      type: 'General Cargo',
      weight: '',
      l: '',
      w: '',
      h: '',
      method: preselectedMethod ?? 'air',
      notes: '',
    })
  }

  if (done) {
    return (
      <section id="booking" className="bg-[#121117] py-16 md:py-24">
        <div className="container-wide">
          <div className="max-w-xl mx-auto bg-[#1A1922] rounded-3xl p-8 sm:p-12 text-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="w-16 h-16 rounded-full bg-[#F59E0B]/15 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={32} className="text-[#F59E0B]" />
            </motion.div>

            <div className="inline-block font-heading font-bold text-xs px-3.5 py-1 rounded-full bg-[#24222D] text-[#FACC15] mb-4">
              {refCode}
            </div>

            <h2 className="display-md text-white mb-3">Booking Request Received</h2>
            <p className="font-body text-white/60 text-sm sm:text-base leading-relaxed mb-8">
              Thank you, <strong className="text-white">{sender.name}</strong>. Our Lagos dispatch desk will reach out within 24 hours to confirm rates and pickup for your{' '}
              <span className="text-[#FACC15]">{selectedMethodObj.label}</span> shipment to{' '}
              <strong className="text-white">{receiver.country}</strong>.
            </p>

            <button type="button" onClick={resetForm} className="btn btn-primary px-7 py-3.5 text-sm font-semibold">
              Book Another Shipment
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="bg-[#121117] py-12 md:py-20 overflow-x-clip">
      <div className="container-wide">
        {/* Header */}
        <div className="max-w-2xl mb-10 md:mb-12">
          <div className="section-label">
            <span className="label-tag text-[#F59E0B]">Cargo Booking</span>
          </div>
          <h1 className="display-lg text-white mb-3">
            Book your shipment <span className="text-[#F59E0B]">in minutes.</span>
          </h1>
          <p className="font-body text-white/55 text-sm sm:text-base leading-relaxed">
            Configure your freight mode, pickup and destination details below. No payment is taken upfront — we confirm pricing within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clean Modular Booking Form */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* 01 · Shipping Mode */}
            <div className="bg-[#1A1922] rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <span className="font-heading font-bold text-base sm:text-lg text-white">
                  Shipping Mode
                </span>
                <span className="font-body text-xs text-white/40">Select freight lane</span>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {methods.map(m => {
                  const Icon = m.Icon
                  const active = cargo.method === m.id
                  return (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setCargo({ ...cargo, method: m.id })}
                      className={`rounded-2xl p-4 text-left transition-colors border ${
                        active
                          ? 'bg-[#F59E0B] border-[#F59E0B] text-[#121117]'
                          : 'bg-[#121117] border-white/[0.07] text-white hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                            active ? 'bg-[#121117]/15 text-[#121117]' : 'bg-[#22202B] text-[#F59E0B]'
                          }`}
                        >
                          <Icon size={17} />
                        </div>
                        <span
                          className={`font-body text-[11px] font-medium ${
                            active ? 'text-[#121117]/80' : 'text-white/45'
                          }`}
                        >
                          {m.eta}
                        </span>
                      </div>
                      <div className="font-heading font-bold text-sm">{m.label}</div>
                      <div
                        className={`font-body text-xs mt-0.5 ${
                          active ? 'text-[#121117]/75' : 'text-white/45'
                        }`}
                      >
                        {m.note}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 02 · Sender & Receiver */}
            <div className="bg-[#1A1922] rounded-3xl p-6 sm:p-8 grid gap-8">
              {/* Sender */}
              <div>
                <h2 className="font-heading font-bold text-base sm:text-lg text-white mb-4">
                  Sender Details (Pickup)
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <Field
                    label="Full Name"
                    placeholder="Abiola DaSilva"
                    value={sender.name}
                    onChange={v => setSender({ ...sender, name: v })}
                    req
                  />
                  <Field
                    label="Company / Business"
                    placeholder="Optional"
                    value={sender.company}
                    onChange={v => setSender({ ...sender, company: v })}
                  />
                  <Field
                    label="Phone Number"
                    placeholder="+234 803 915 7772"
                    value={sender.phone}
                    onChange={v => setSender({ ...sender, phone: v })}
                    req
                  />
                  <Field
                    label="Email Address"
                    placeholder="you@company.com"
                    type="email"
                    value={sender.email}
                    onChange={v => setSender({ ...sender, email: v })}
                  />
                </div>
                <Field
                  label="Pickup Address"
                  placeholder="4 Kolawole Odunsi, Ikeja, Lagos"
                  value={sender.address}
                  onChange={v => setSender({ ...sender, address: v })}
                  req
                />
              </div>

              <div className="h-px bg-white/[0.07]" />

              {/* Receiver */}
              <div>
                <h2 className="font-heading font-bold text-base sm:text-lg text-white mb-4">
                  Receiver Details (Delivery)
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <Field
                    label="Full Name"
                    placeholder="Jane Smith"
                    value={receiver.name}
                    onChange={v => setReceiver({ ...receiver, name: v })}
                    req
                  />
                  <Field
                    label="Phone Number"
                    placeholder="+44 7700 900000"
                    value={receiver.phone}
                    onChange={v => setReceiver({ ...receiver, phone: v })}
                    req
                  />
                  <Field
                    label="Destination Country"
                    placeholder="United Kingdom"
                    value={receiver.country}
                    onChange={v => setReceiver({ ...receiver, country: v })}
                    req
                  />
                  <Field
                    label="Email Address"
                    placeholder="receiver@example.com"
                    type="email"
                    value={receiver.email}
                    onChange={v => setReceiver({ ...receiver, email: v })}
                  />
                </div>
                <Field
                  label="Delivery Address"
                  placeholder="456 High Street, London SW1A 1AA"
                  value={receiver.address}
                  onChange={v => setReceiver({ ...receiver, address: v })}
                  req
                />
              </div>
            </div>

            {/* 03 · Cargo Specs */}
            <div className="bg-[#1A1922] rounded-3xl p-6 sm:p-8 grid gap-6">
              <h2 className="font-heading font-bold text-base sm:text-lg text-white">
                Cargo Specifications
              </h2>

              <div>
                <label className="font-body text-white/60 text-xs mb-2.5 block">
                  Cargo Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {cargoTypes.map(t => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setCargo({ ...cargo, type: t })}
                      className={`font-body text-xs px-3.5 py-2 rounded-full transition-colors ${
                        cargo.type === t
                          ? 'bg-[#F59E0B] text-[#121117] font-semibold'
                          : 'bg-[#121117] border border-white/[0.08] text-white/65 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <Field
                  label="Weight (kg)"
                  placeholder="0"
                  type="number"
                  value={cargo.weight}
                  onChange={v => setCargo({ ...cargo, weight: v })}
                />
                <Field
                  label="Length (cm)"
                  placeholder="0"
                  type="number"
                  value={cargo.l}
                  onChange={v => setCargo({ ...cargo, l: v })}
                />
                <Field
                  label="Width (cm)"
                  placeholder="0"
                  type="number"
                  value={cargo.w}
                  onChange={v => setCargo({ ...cargo, w: v })}
                />
                <Field
                  label="Height (cm)"
                  placeholder="0"
                  type="number"
                  value={cargo.h}
                  onChange={v => setCargo({ ...cargo, h: v })}
                />
              </div>

              <div>
                <label className="font-body text-white/60 text-xs mb-1.5 block">
                  Handling Notes
                </label>
                <textarea
                  rows={3}
                  value={cargo.notes}
                  onChange={e => setCargo({ ...cargo, notes: e.target.value })}
                  placeholder="Fragile goods, preferred pickup window, or special packaging needs…"
                  className="w-full bg-[#121117] border border-white/[0.08] rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Live Manifest Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-[#1A1922] rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between mb-6">
                <span className="label-tag text-[#F59E0B]">Live Manifest</span>
                <div className="w-8 h-8 rounded-full bg-[#24222D] flex items-center justify-center text-[#F59E0B]">
                  <MethodIcon size={15} />
                </div>
              </div>

              {/* Route Preview */}
              <div className="rounded-2xl bg-[#121117] p-4 mb-5">
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-body text-white/40">Origin</span>
                  <span className="font-body text-white/40">Destination</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-bold text-white text-sm truncate">
                    {sender.address ? sender.address.split(',')[0] : 'Lagos, NG'}
                  </span>
                  <ArrowRight size={14} className="text-[#F59E0B] flex-shrink-0" />
                  <span className="font-heading font-bold text-[#FACC15] text-sm truncate text-right">
                    {receiver.country || 'Worldwide'}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-3 pb-5 mb-5 border-b border-white/[0.08] text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Freight Mode</span>
                  <span className="font-heading font-semibold text-white text-xs">
                    {selectedMethodObj.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Estimated Transit</span>
                  <span className="font-body text-[#FACC15] text-xs font-medium">
                    {selectedMethodObj.eta}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Cargo Type</span>
                  <span className="font-body text-white/85 text-xs">{cargo.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Weight</span>
                  <span className="font-body text-white/85 text-xs">
                    {cargo.weight ? `${cargo.weight} kg` : 'To be weighed'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Dimensions</span>
                  <span className="font-body text-white/85 text-xs">
                    {cargo.l && cargo.w && cargo.h
                      ? `${cargo.l} × ${cargo.w} × ${cargo.h} cm`
                      : 'Optional'}
                  </span>
                </div>
              </div>

              {/* Assurance Points */}
              <div className="flex flex-col gap-2.5 mb-6">
                <div className="flex items-center gap-2.5 font-body text-xs text-white/60">
                  <Package size={14} className="text-[#F59E0B] flex-shrink-0" />
                  <span>Protective crating &amp; labelling available</span>
                </div>
                <div className="flex items-center gap-2.5 font-body text-xs text-white/60">
                  <ShieldCheck size={14} className="text-[#F59E0B] flex-shrink-0" />
                  <span>Customs clearance &amp; documentation support</span>
                </div>
                <div className="flex items-center gap-2.5 font-body text-xs text-white/60">
                  <Clock size={14} className="text-[#F59E0B] flex-shrink-0" />
                  <span>Quote &amp; pickup confirmed within 24h</span>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl bg-red-500/10 border border-red-400/25 p-3 mb-4 font-body text-red-400 text-xs">
                  <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full py-3.5 text-sm font-semibold"
              >
                Submit Booking Request <ArrowRight size={15} />
              </button>

              <p className="font-body text-white/40 text-[11px] text-center mt-3 leading-relaxed">
                No payment is charged now. Confirm rates before dispatch.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
