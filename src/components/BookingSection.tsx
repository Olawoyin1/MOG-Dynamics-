import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronRight, AlertCircle, Plane, Ship, Truck } from 'lucide-react'
import type { ShippingMethodId } from './ServicesSection'

type Step = 1 | 2 | 3 | 4

const stepLabels = ['Sender', 'Receiver', 'Cargo', 'Review']

const methods: {
  id: ShippingMethodId
  label: string
  note: string
  eta: string
  Icon: typeof Plane
}[] = [
  { id: 'air',  label: 'Air Freight',          note: 'Fastest · International',     eta: '2–5 business days', Icon: Plane },
  { id: 'sea',  label: 'Sea Freight',           note: 'Cost-effective · High volume', eta: '3–6 weeks FCL/LCL', Icon: Ship },
  { id: 'road', label: 'Road / Local Delivery', note: 'Within Nigeria',               eta: 'Same / Next day',   Icon: Truck },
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
        className="w-full bg-[#121117] border border-white/[0.09] rounded-xl px-4 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors"
      />
    </div>
  )
}

interface BookingSectionProps {
  preselectedMethod?: ShippingMethodId
}

export default function BookingSection({ preselectedMethod }: BookingSectionProps) {
  const [step, setStep] = useState<Step>(1)
  const [maxStep, setMaxStep] = useState<Step>(1)
  const [done, setDone] = useState(false)
  const [validationError, setValidationError] = useState('')

  const [sender, setSender] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    address: '',
  })
  const [receiver, setRcv] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    country: '',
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

  const selectedMethodObj = methods.find(m => m.id === cargo.method)

  const handleNext = () => {
    setValidationError('')
    if (step === 1) {
      if (!sender.name.trim() || !sender.phone.trim() || !sender.address.trim()) {
        setValidationError('Please enter sender full name, phone number, and pickup address.')
        return
      }
    }
    if (step === 2) {
      if (!receiver.name.trim() || !receiver.phone.trim() || !receiver.country.trim() || !receiver.address.trim()) {
        setValidationError('Please enter receiver name, phone, country, and delivery address.')
        return
      }
    }
    if (step === 3) {
      if (!cargo.type || !cargo.method) {
        setValidationError('Please select a cargo type and shipping method.')
        return
      }
    }
    const next = (step + 1) as Step
    setStep(next)
    setMaxStep(prev => (next > prev ? next : prev))
  }

  const resetForm = () => {
    setDone(false)
    setStep(1)
    setMaxStep(1)
    setValidationError('')
    setSender({ name: '', company: '', email: '', phone: '', address: '' })
    setRcv({ name: '', email: '', phone: '', address: '', country: '' })
    setCargo({ type: 'General Cargo', weight: '', l: '', w: '', h: '', method: 'air', notes: '' })
  }

  if (done) {
    return (
      <section id="booking" className="bg-[#121117] section-gap">
        <div className="container-wide">
          <div className="max-w-lg mx-auto surface rounded-3xl p-8 sm:p-10 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 220 }}
              className="w-16 h-16 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={32} className="text-[#F59E0B]" />
            </motion.div>
            <h2 className="display-md text-white mb-3">Booking Received</h2>
            <p className="font-body text-white/60 text-sm sm:text-base leading-relaxed mb-7">
              Thank you, <strong className="text-white">{sender.name || 'valued customer'}</strong>. Our logistics desk will reach out within 24 hours to confirm pickup and final quote for your{' '}
              <span className="text-[#FACC15]">{selectedMethodObj?.label}</span> shipment.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetForm}>
              Book Another Shipment
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="bg-[#121117] section-gap overflow-hidden">
      <div className="container-wide">
        <div className="section-label">
          <span className="label-tag text-[#F59E0B]">Cargo Booking</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <h2 className="display-lg text-white">Book your shipment</h2>
            <h2 className="display-lg text-[#F59E0B]">in minutes.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-white/50 text-sm sm:text-base leading-relaxed">
              Complete the four-step manifest below. No upfront payment required — our team confirms pricing and schedules pickup within 24 hours.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="surface rounded-2xl p-6">
              <div className="flex flex-col gap-2 mb-6">
                {stepLabels.map((l, i) => {
                  const s = (i + 1) as Step
                  const active = step === s
                  const passed = step > s
                  const clickable = s <= maxStep
                  return (
                    <button
                      type="button"
                      key={l}
                      disabled={!clickable}
                      onClick={() => {
                        if (clickable) {
                          setValidationError('')
                          setStep(s)
                        }
                      }}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-[#F59E0B]/[0.12] border border-[#F59E0B]/30'
                          : clickable
                            ? 'hover:bg-white/[0.04]'
                            : 'opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0 font-heading font-bold transition-all ${
                          passed
                            ? 'bg-[#F59E0B] text-[#121117]'
                            : active
                              ? 'bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/35'
                              : 'bg-[#24222D] text-white/40'
                        }`}
                      >
                        {passed ? <CheckCircle2 size={13} /> : s}
                      </div>
                      <span
                        className={`font-heading font-semibold text-sm ${
                          active ? 'text-white' : passed ? 'text-white/70' : 'text-white/40'
                        }`}
                      >
                        {l}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="h-1 bg-white/[0.08] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#F59E0B] rounded-full"
                  animate={{ width: `${(step / 4) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
              <div className="font-body text-white/45 text-xs mt-2 text-right">
                Step {step} of 4
              </div>
            </div>

            <div className="surface rounded-2xl p-5">
              <div className="label-tag text-white/45 mb-3">Live Summary</div>
              <div className="flex flex-col gap-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Mode</span>
                  <span className="font-heading font-semibold text-white text-xs">
                    {selectedMethodObj?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Est. Transit</span>
                  <span className="font-body text-[#FACC15] text-xs">
                    {selectedMethodObj?.eta}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Cargo Type</span>
                  <span className="font-body text-white/85 text-xs">{cargo.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/50 text-xs">Weight</span>
                  <span className="font-body text-white/85 text-xs">
                    {cargo.weight ? `${cargo.weight} kg` : 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 surface rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="s1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-5"
                >
                  <h3 className="font-heading font-bold text-xl text-white">
                    Sender Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field
                      label="Full Name"
                      placeholder="John Doe"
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
                      label="Email"
                      placeholder="john@example.com"
                      value={sender.email}
                      onChange={v => setSender({ ...sender, email: v })}
                      type="email"
                    />
                    <Field
                      label="Phone"
                      placeholder="+234 801 234 5678"
                      value={sender.phone}
                      onChange={v => setSender({ ...sender, phone: v })}
                      req
                    />
                  </div>
                  <Field
                    label="Pickup Address"
                    placeholder="123 Unity Road, Ikeja, Lagos"
                    value={sender.address}
                    onChange={v => setSender({ ...sender, address: v })}
                    req
                  />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="s2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-5"
                >
                  <h3 className="font-heading font-bold text-xl text-white">
                    Receiver Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field
                      label="Full Name"
                      placeholder="Jane Smith"
                      value={receiver.name}
                      onChange={v => setRcv({ ...receiver, name: v })}
                      req
                    />
                    <Field
                      label="Email"
                      placeholder="jane@example.com"
                      value={receiver.email}
                      onChange={v => setRcv({ ...receiver, email: v })}
                      type="email"
                    />
                    <Field
                      label="Phone"
                      placeholder="+44 7700 900000"
                      value={receiver.phone}
                      onChange={v => setRcv({ ...receiver, phone: v })}
                      req
                    />
                    <Field
                      label="Destination Country"
                      placeholder="United Kingdom"
                      value={receiver.country}
                      onChange={v => setRcv({ ...receiver, country: v })}
                      req
                    />
                  </div>
                  <Field
                    label="Delivery Address"
                    placeholder="456 High Street, London SW1A 1AA"
                    value={receiver.address}
                    onChange={v => setRcv({ ...receiver, address: v })}
                    req
                  />
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="s3"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-6"
                >
                  <h3 className="font-heading font-bold text-xl text-white">Cargo Details</h3>

                  <div>
                    <label className="font-body text-white/60 text-xs mb-2.5 block">
                      Cargo Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {cargoTypes.map(t => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setCargo({ ...cargo, type: t })}
                          className={`font-body text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                            cargo.type === t
                              ? 'bg-[#F59E0B] border-[#F59E0B] text-[#121117] font-medium'
                              : 'border-white/[0.1] bg-[#22202B] text-white/60 hover:text-white hover:border-white/25'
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
                    <label className="font-body text-white/60 text-xs mb-2.5 block">
                      Shipping Method
                    </label>
                    <div className="grid sm:grid-cols-3 gap-2.5">
                      {methods.map(m => {
                        const Icon = m.Icon
                        const active = cargo.method === m.id
                        return (
                          <button
                            type="button"
                            key={m.id}
                            onClick={() => setCargo({ ...cargo, method: m.id })}
                            className={`flex flex-col justify-between p-4 rounded-xl border transition-colors text-left ${
                              active
                                ? 'border-[#F59E0B] bg-[#F59E0B]/12'
                                : 'border-white/[0.08] bg-[#22202B] hover:border-white/[0.2]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <Icon
                                size={16}
                                className={active ? 'text-[#F59E0B]' : 'text-white/55'}
                              />
                              {active && <CheckCircle2 size={15} className="text-[#F59E0B]" />}
                            </div>
                            <div>
                              <div className="font-heading font-semibold text-white text-sm">
                                {m.label}
                              </div>
                              <div className="font-body text-white/50 text-xs mt-0.5">
                                {m.note}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="font-body text-white/60 text-xs mb-1.5 block">
                      Special Instructions
                    </label>
                    <textarea
                      rows={3}
                      value={cargo.notes}
                      onChange={e => setCargo({ ...cargo, notes: e.target.value })}
                      placeholder="Fragile handling, temperature-sensitive, pickup window…"
                      className="w-full bg-[#121117] border border-white/[0.09] rounded-xl px-4 py-2.5 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="s4"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-4"
                >
                  <h3 className="font-heading font-bold text-xl text-white">Review &amp; Confirm</h3>
                  {[
                    {
                      title: 'Sender',
                      rows: [
                        ['Name', sender.name],
                        ['Company', sender.company],
                        ['Email', sender.email],
                        ['Phone', sender.phone],
                        ['Address', sender.address],
                      ],
                    },
                    {
                      title: 'Receiver',
                      rows: [
                        ['Name', receiver.name],
                        ['Country', receiver.country],
                        ['Phone', receiver.phone],
                        ['Address', receiver.address],
                      ],
                    },
                    {
                      title: 'Cargo',
                      rows: [
                        ['Type', cargo.type],
                        ['Weight', cargo.weight ? `${cargo.weight} kg` : '—'],
                        [
                          'Dimensions',
                          cargo.l && cargo.w && cargo.h
                            ? `${cargo.l} × ${cargo.w} × ${cargo.h} cm`
                            : '—',
                        ],
                        ['Method', selectedMethodObj?.label || '—'],
                      ],
                    },
                  ].map(section => (
                    <div
                      key={section.title}
                      className="bg-[#22202B] border border-white/[0.07] rounded-xl p-5"
                    >
                      <div className="label-tag text-[#F59E0B] mb-3">{section.title}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {section.rows.map(([k, v]) => (
                          <div key={k} className="min-w-0">
                            <span className="font-body text-white/45 text-xs block">{k}</span>
                            <span className="font-body text-white text-sm break-words">
                              {(v as string) || '—'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <p className="font-body text-white/45 text-xs leading-relaxed">
                    Our dispatch team will contact you to confirm final rates and pickup timing. No payment is taken at this stage.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {validationError && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 font-body text-red-400 text-xs mt-5"
              >
                <AlertCircle size={14} /> {validationError}
              </motion.p>
            )}

            <div className="flex justify-between mt-8 pt-5 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setValidationError('')
                  if (step > 1) setStep(s => (s - 1) as Step)
                }}
                disabled={step === 1}
                className="btn btn-ghost disabled:opacity-25 disabled:cursor-not-allowed text-sm"
              >
                Back
              </button>
              {step < 4 ? (
                <button type="button" onClick={handleNext} className="btn btn-primary text-sm">
                  Continue <ChevronRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setDone(true)}
                  className="btn btn-primary text-sm"
                >
                  Submit Booking <CheckCircle2 size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
