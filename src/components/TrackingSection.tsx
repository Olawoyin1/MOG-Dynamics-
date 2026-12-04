import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, CheckCircle2, Clock, AlertCircle, Copy, Check, Plane, Truck, Package } from 'lucide-react'
import type { TrackingTab } from './Navigation'

interface DemoShipment {
  tab: TrackingTab
  status: string
  origin: string
  destination: string
  service: string
  weight: string
  eta: string
  progress: number
  events: { label: string; time: string; done: boolean }[]
}

const demos: Record<string, DemoShipment> = {
  'MOG-EXP-001': {
    tab: 'export',
    status: 'In Transit',
    origin: 'Lagos, Nigeria',
    destination: 'London, United Kingdom',
    service: 'Air Freight',
    weight: '24 kg',
    eta: 'Dec 4 · 14:00',
    progress: 65,
    events: [
      { label: 'Shipment created',     time: 'Dec 1 · 09:00', done: true },
      { label: 'Picked up',            time: 'Dec 1 · 14:30', done: true },
      { label: 'Processed at origin',  time: 'Dec 2 · 08:15', done: true },
      { label: 'Departed Lagos (LOS)', time: 'Dec 2 · 22:40', done: true },
      { label: 'Arrived London (LHR)', time: 'Dec 3 · 06:50', done: false },
      { label: 'Customs clearance',    time: 'Pending',       done: false },
      { label: 'Delivered',            time: 'Est. Dec 4',    done: false },
    ],
  },
  'MOG-IMP-042': {
    tab: 'import',
    status: 'Customs Clearance',
    origin: 'Dubai, UAE',
    destination: 'Lagos, Nigeria',
    service: 'Air Freight Import',
    weight: '58 kg',
    eta: 'Dec 5 · 16:00',
    progress: 55,
    events: [
      { label: 'Order received',        time: 'Nov 28 · 11:00',  done: true },
      { label: 'Dispatched from Dubai', time: 'Nov 29 · 15:00',  done: true },
      { label: 'Arrived Lagos',         time: 'Dec 1 · 03:20',   done: true },
      { label: 'Customs clearance',     time: 'Dec 2 · Ongoing', done: false },
      { label: 'Released for delivery', time: 'Pending',         done: false },
      { label: 'Delivered',             time: 'Est. Dec 5',      done: false },
    ],
  },
  'MOG-LOC-128': {
    tab: 'local',
    status: 'Out for Delivery',
    origin: 'Ikeja, Lagos',
    destination: 'Victoria Island, Lagos',
    service: 'Same-Day Delivery',
    weight: '5 kg',
    eta: 'Today · 15:00',
    progress: 82,
    events: [
      { label: 'Order placed',     time: 'Today · 08:00', done: true },
      { label: 'Picked up',        time: 'Today · 10:15', done: true },
      { label: 'At dispatch hub',  time: 'Today · 11:00', done: true },
      { label: 'Out for delivery', time: 'Today · 12:30', done: true },
      { label: 'Delivered',        time: 'Est. 15:00',    done: false },
    ],
  },
}

const sampleByTab: Record<TrackingTab, string> = {
  export: 'MOG-EXP-001',
  import: 'MOG-IMP-042',
  local:  'MOG-LOC-128',
}

interface TrackingSectionProps {
  selectedTab?: TrackingTab
  onTabChange?: (tab: TrackingTab) => void
}

export default function TrackingSection({ selectedTab, onTabChange }: TrackingSectionProps) {
  const [tab, setTab] = useState<TrackingTab>(selectedTab ?? 'export')
  const [input, setInput] = useState('')
  const [result, setResult] = useState<DemoShipment | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tracked, setTracked] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (selectedTab && selectedTab !== tab) {
      setTab(selectedTab)
      setResult(null)
      setError('')
    }
  }, [selectedTab, tab])

  const switchTab = (next: TrackingTab) => {
    setTab(next)
    onTabChange?.(next)
    setResult(null)
    setError('')
  }

  const runLookup = (rawCode: string) => {
    const q = rawCode.trim().toUpperCase()
    if (!q) {
      setError('Enter a tracking number.')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)
    setTimeout(() => {
      const hit = demos[q]
      if (hit) {
        setTab(hit.tab)
        onTabChange?.(hit.tab)
        setResult(hit)
        setTracked(q)
      } else {
        setError(`No shipment found. Try ${sampleByTab[tab]}`)
      }
      setLoading(false)
    }, 550)
  }

  const handleCopy = () => {
    if (!tracked) return
    navigator.clipboard?.writeText(tracked)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="tracking" className="bg-[#16151D] section-gap overflow-hidden">
      <div className="container-wide">
        <div className="section-label">
          <span className="label-tag text-[#F59E0B]">Shipment Tracking</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <h2 className="display-lg text-white">Your shipment,</h2>
            <h2 className="display-lg text-[#F59E0B]">always in reach.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-white/50 text-sm sm:text-base leading-relaxed">
              Real-time milestone updates across export, import, and local lanes. Enter your airway bill or click a sample ID below.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 surface rounded-2xl p-6 sm:p-7">
            <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-[#121117] border border-white/[0.07] rounded-full mb-6">
              {(['export', 'import', 'local'] as TrackingTab[]).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => switchTab(t)}
                  className={`py-2 rounded-full label-tag transition-colors duration-200 capitalize ${
                    tab === t
                      ? 'bg-[#F59E0B] text-[#121117]'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <label className="font-body text-white/60 text-xs mb-2 block">
              Tracking number
            </label>
            <div className="flex gap-2.5 mb-4">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && runLookup(input)}
                placeholder={`e.g. ${sampleByTab[tab]}`}
                className="flex-1 min-w-0 bg-[#121117] border border-white/[0.09] rounded-full px-5 py-3 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors"
              />
              <button
                type="button"
                onClick={() => runLookup(input)}
                disabled={loading}
                aria-label="Track shipment"
                className="btn btn-primary px-5 py-3 flex-shrink-0"
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-[#121117]/30 border-t-[#121117] rounded-full"
                  />
                ) : (
                  <>
                    <Search size={15} />
                    <span className="hidden sm:inline">Track</span>
                  </>
                )}
              </button>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 font-body text-red-400 text-xs mb-4"
              >
                <AlertCircle size={13} /> {error}
              </motion.p>
            )}

            <div className="pt-4 border-t border-white/[0.07]">
              <div className="font-body text-white/40 text-xs mb-2.5">
                Demo tracking IDs (click to preview):
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.keys(demos).map(code => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setInput(code)
                      runLookup(code)
                    }}
                    className={`font-body text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                      tracked === code && result
                        ? 'bg-[#F59E0B]/15 border-[#F59E0B]/45 text-[#FACC15]'
                        : 'bg-[#22202B] border-white/[0.08] text-white/65 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[280px] surface rounded-2xl p-8 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#24222D] border border-white/[0.08] flex items-center justify-center mb-4">
                    <Package size={20} className="text-white/40" />
                  </div>
                  <div className="font-heading font-semibold text-white text-base mb-1.5">
                    Ready to locate your cargo
                  </div>
                  <p className="font-body text-white/45 text-sm max-w-sm">
                    Enter your MOG tracking reference or select a demo shipment ID to inspect live transit telemetry.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[280px] surface rounded-2xl p-8 flex flex-col items-center justify-center gap-3.5"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    className="w-8 h-8 border-2 border-[#F59E0B]/20 border-t-[#F59E0B] rounded-full"
                  />
                  <p className="font-body text-white/50 text-sm">Querying carrier telemetry…</p>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="surface rounded-2xl overflow-hidden"
                >
                  <div className="p-6 border-b border-white/[0.07]">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div>
                        <div className="font-body text-white/45 text-xs mb-1">Tracking reference</div>
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-bold text-lg text-white">
                            {tracked}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopy}
                            aria-label="Copy tracking number"
                            className="p-1.5 rounded-lg bg-[#24222D] hover:bg-[#2F2D3B] text-white/60 hover:text-white transition-colors"
                          >
                            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                          </button>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 font-body text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#F59E0B]/15 text-[#FBBF24] border border-[#F59E0B]/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
                        {result.status}
                      </span>
                    </div>

                    <div className="mb-5 p-4 rounded-xl bg-[#22202B] border border-white/[0.06]">
                      <div className="flex items-center justify-between text-xs mb-2.5">
                        <span className="font-heading font-semibold text-white">{result.origin}</span>
                        <span className="font-heading font-semibold text-white text-right">{result.destination}</span>
                      </div>
                      <div className="relative h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${result.progress}%` }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                          className="h-full bg-[#F59E0B] rounded-full"
                        />
                      </div>
                      <div className="flex items-center justify-between mt-2 text-[11px] text-white/45">
                        <span className="inline-flex items-center gap-1">
                          {result.tab === 'local' ? <Truck size={11} className="text-[#F59E0B]" /> : <Plane size={11} className="text-[#F59E0B]" />}
                          {result.service}
                        </span>
                        <span>Est. Arrival: {result.eta}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {[
                        ['Service', result.service],
                        ['Cargo Weight', result.weight],
                        ['Est. Arrival', result.eta],
                      ].map(([l, v]) => (
                        <div key={l}>
                          <div className="font-body text-white/40 text-xs mb-0.5">{l}</div>
                          <div className="font-heading font-semibold text-white text-xs sm:text-sm leading-snug">
                            {v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="label-tag text-white/45 mb-5">Milestone Timeline</div>
                    <div className="flex flex-col">
                      {result.events.map((ev, i) => {
                        const isNext = !ev.done && (i === 0 || result.events[i - 1].done)
                        return (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex gap-3.5"
                          >
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                                  ev.done
                                    ? 'bg-[#F59E0B]'
                                    : isNext
                                      ? 'bg-[#F59E0B]/20 border border-[#F59E0B]'
                                      : 'bg-[#24222D] border border-white/10'
                                }`}
                              >
                                {ev.done ? (
                                  <CheckCircle2 size={12} className="text-[#121117]" />
                                ) : (
                                  <Clock
                                    size={11}
                                    className={isNext ? 'text-[#F59E0B]' : 'text-white/35'}
                                  />
                                )}
                              </div>
                              {i < result.events.length - 1 && (
                                <div
                                  className={`w-px flex-1 my-1 ${
                                    ev.done ? 'bg-[#F59E0B]/40' : 'bg-white/[0.08]'
                                  }`}
                                  style={{ minHeight: 20 }}
                                />
                              )}
                            </div>
                            <div className={`pb-4 ${i === result.events.length - 1 ? 'pb-0' : ''}`}>
                              <div
                                className={`font-heading font-semibold text-sm ${
                                  ev.done
                                    ? 'text-white'
                                    : isNext
                                      ? 'text-[#FACC15]'
                                      : 'text-white/40'
                                }`}
                              >
                                {ev.label}
                              </div>
                              <div className="font-body text-white/40 text-xs mt-0.5">{ev.time}</div>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
