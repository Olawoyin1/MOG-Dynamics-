import { useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Package,
  Truck,
  Globe2,
  Plane,
  Ship,
  Zap,
} from 'lucide-react'

export type ShippingMethodId = 'air' | 'sea' | 'road'

type ServiceArtType = 'warehouse' | 'dispatch' | 'global' | 'air' | 'sea' | 'express'

interface ServiceItem {
  id: string
  art: ServiceArtType
  Icon: typeof Package
  shortLabel: string
  title: string
  desc: string
  tag: string
  method: ShippingMethodId
  highlights: string[]
}

const services: ServiceItem[] = [
  {
    id: 'storage',
    art: 'warehouse',
    Icon: Package,
    shortLabel: 'Warehousing',
    title: 'Packaging & Storage',
    desc: 'Export-grade protective crating, shrink-wrapping, and secure climate-aware warehousing from origin to dispatch.',
    tag: 'Fulfillment',
    method: 'road',
    highlights: ['IATA-grade crating', 'Barcode inventory sync', '24/7 monitored hub'],
  },
  {
    id: 'dispatch',
    art: 'dispatch',
    Icon: Truck,
    shortLabel: 'Dispatch',
    title: 'Cargo & Dispatch',
    desc: 'Scheduled pickup, consolidation, and streamlined dispatch with end-to-end barcode and milestone visibility.',
    tag: 'Operations',
    method: 'road',
    highlights: ['Doorstep cargo pickup', 'Automated load consolidation', 'Live dispatch alerts'],
  },
  {
    id: 'worldwide',
    art: 'global',
    Icon: Globe2,
    shortLabel: 'Global',
    title: 'Worldwide Transport',
    desc: 'Door-to-door international freight connecting Nigerian businesses to global trade hubs with full customs support.',
    tag: 'Global Door-to-Door',
    method: 'air',
    highlights: ['50+ destination countries', 'Customs documentation', 'DHL / UPS / FedEx lanes'],
  },
  {
    id: 'air',
    art: 'air',
    Icon: Plane,
    shortLabel: 'Air Freight',
    title: 'International Air Freight',
    desc: 'Priority air cargo lanes for urgent commercial goods, electronics, and time-critical parcels worldwide.',
    tag: '2–5 Days Transit',
    method: 'air',
    highlights: ['Express airport clearance', 'Priority tarmac uplift', 'High-value cargo care'],
  },
  {
    id: 'sea',
    art: 'sea',
    Icon: Ship,
    shortLabel: 'Sea Freight',
    title: 'Sea Freight',
    desc: 'Cost-effective ocean shipping with FCL and LCL container options tailored for bulk inventory and heavy equipment.',
    tag: 'FCL & LCL',
    method: 'sea',
    highlights: ['Full & shared containers', 'Apapa & Tin Can clearing', 'Heavy machinery ready'],
  },
  {
    id: 'express',
    art: 'express',
    Icon: Zap,
    shortLabel: 'Express',
    title: 'Fast Local & Interstate',
    desc: 'Rapid same-day delivery across Lagos and express next-day interstate dispatch across major Nigerian cities.',
    tag: 'Same-Day Lagos',
    method: 'road',
    highlights: ['Same-day Lagos metro', 'Next-day Abuja & PH', 'Dedicated fleet tracking'],
  },
]

function SemiTruckGroup({
  reduceMotion,
  bodyColor = '#F1F5F9',
  cabColor = '#E2E8F0',
  stripeColor = '#FF5C1A',
  fast = false,
}: {
  reduceMotion: boolean
  bodyColor?: string
  cabColor?: string
  stripeColor?: string
  fast?: boolean
}) {
  const wheelDuration = fast ? 0.45 : 0.75

  return (
    <g>
      {/* Headlight beam cone */}
      <motion.path
        d="M167 44 L180 39 V55 L167 50 Z"
        fill="#FDE047"
        animate={reduceMotion ? undefined : { opacity: [0.22, 0.65, 0.22] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Chassis steel rail & undercarriage */}
      <rect x="8" y="49" width="152" height="6" rx="2" fill="#1F2937" />
      <rect x="96" y="45" width="22" height="10" rx="2" fill="#334155" />
      <rect x="100" y="47" width="14" height="7" rx="3" fill="#94A3B8" />
      <rect x="10" y="49" width="4" height="12" rx="1" fill="#0F172A" />

      {/* Chrome vertical exhaust stack */}
      <rect x="115" y="10" width="4" height="36" rx="2" fill="#CBD5E1" />
      <path d="M115 10 C115 7 112 6 110 6" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />

      {/* Corrugated Cargo Trailer */}
      <rect x="8" y="8" width="102" height="42" rx="4" fill={bodyColor} />
      <rect x="8" y="8" width="102" height="3.5" rx="1.5" fill="#CBD5E1" />
      {[20, 32, 44, 56, 68, 80, 92].map(x => (
        <line key={x} x1={x} y1="12" x2={x} y2="46" stroke="#CBD5E1" strokeWidth="1.2" />
      ))}
      <rect x="8" y="34" width="102" height="6.5" fill={stripeColor} />
      <rect x="16" y="18" width="32" height="11" rx="2" fill="#1E293B" />
      <text
        x="32"
        y="26"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="7"
        letterSpacing="0.8"
      >
        MOG
      </text>
      <rect x="6" y="41" width="3" height="6" rx="1" fill="#EF4444" />

      {/* Aerodynamic Tractor Cab */}
      <path
        d="M118 16 H142 C148 16 153 21 156 29 L164 33 C166 34 167 37 167 41 V51 H118 Z"
        fill={cabColor}
      />
      <rect x="132" y="13.5" width="7" height="3" rx="1.5" fill="#F59E0B" />
      <rect x="118" y="37" width="49" height="4" fill={stripeColor} />
      <path d="M139 20 H148 L153 31 H139 Z" fill="#1E293B" />
      <rect x="123" y="20" width="13" height="11" rx="2" fill="#1E293B" />
      <rect x="142" y="23" width="3.5" height="9" rx="1.5" fill="#0F172A" />
      <line x1="139" y1="26" x2="142" y2="26" stroke="#334155" strokeWidth="1.5" />
      <rect x="125" y="34" width="5" height="2" rx="1" fill="#475569" />
      <rect x="125" y="47" width="10" height="3" rx="1" fill="#64748B" />
      <rect x="163" y="34" width="4" height="9" rx="1" fill="#94A3B8" />
      <rect x="161" y="46" width="7" height="5" rx="1.5" fill="#CBD5E1" />
      <rect x="163" y="42" width="4.5" height="4" rx="1" fill="#FDE047" />

      {/* Wheel arches */}
      {[26, 48, 145].map(cx => (
        <path key={`arch-${cx}`} d={`M${cx - 12} 54 A12 12 0 0 1 ${cx + 12} 54`} fill="#0F172A" />
      ))}

      {/* Multi-axle detailed wheels */}
      {[26, 48, 145].map(cx => (
        <g key={`wheel-${cx}`}>
          <circle cx={cx} cy="56" r="10.5" fill="#111827" />
          <circle cx={cx} cy="56" r="8.5" stroke="#374151" strokeWidth="1.2" fill="none" />
          <circle cx={cx} cy="56" r="5.5" fill="#E2E8F0" />
          <circle cx={cx} cy="56" r="2.2" fill="#475569" />
          <motion.g
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: wheelDuration, repeat: Infinity, ease: 'linear' }}
            style={{ originX: `${cx}px`, originY: '56px' }}
          >
            <line x1={cx - 4.2} y1="56" x2={cx + 4.2} y2="56" stroke="#334155" strokeWidth="1.3" />
            <line x1={cx} y1="51.8" x2={cx} y2="60.2" stroke="#334155" strokeWidth="1.3" />
            <circle cx={cx - 3.2} cy="53.5" r="0.8" fill="#1E293B" />
            <circle cx={cx + 3.2} cy="58.5" r="0.8" fill="#1E293B" />
          </motion.g>
        </g>
      ))}
    </g>
  )
}

function RealisticSemiTruck({
  reduceMotion,
  className = 'w-28 h-12',
  bodyColor = '#F1F5F9',
  cabColor = '#E2E8F0',
  stripeColor = '#FF5C1A',
  fast = false,
}: {
  reduceMotion: boolean
  className?: string
  bodyColor?: string
  cabColor?: string
  stripeColor?: string
  fast?: boolean
}) {
  return (
    <svg viewBox="0 0 180 76" fill="none" className={className} aria-hidden="true">
      <SemiTruckGroup
        reduceMotion={reduceMotion}
        bodyColor={bodyColor}
        cabColor={cabColor}
        stripeColor={stripeColor}
        fast={fast}
      />
    </svg>
  )
}

function StageScene({
  type,
  reduceMotion,
}: {
  type: ServiceArtType
  reduceMotion: boolean
}) {
  switch (type) {
    case 'warehouse':
      return (
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Warehouse shelving backdrop */}
          <rect x="28" y="34" width="130" height="120" rx="10" fill="#1D1C26" stroke="#2D2B3B" strokeWidth="2" />
          <line x1="28" y1="74" x2="158" y2="74" stroke="#2D2B3B" strokeWidth="3" />
          <line x1="28" y1="114" x2="158" y2="114" stroke="#2D2B3B" strokeWidth="3" />
          <rect x="42" y="46" width="34" height="24" rx="4" fill="#93C5FD" />
          <rect x="84" y="42" width="44" height="28" rx="4" fill="#F59E0B" />
          <rect x="44" y="84" width="48" height="26" rx="4" fill="#86EFAC" />
          <rect x="100" y="88" width="40" height="22" rx="4" fill="#FDE68A" />

          {/* Moving conveyor belt */}
          <rect x="24" y="158" width="332" height="16" rx="8" fill="#24222D" stroke="#343145" strokeWidth="2" />
          <motion.line
            x1="36"
            y1="166"
            x2="344"
            y2="166"
            stroke="#FF5C1A"
            strokeWidth="2.5"
            strokeDasharray="10 14"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, -48] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Moving export crate on conveyor */}
          <motion.g
            animate={reduceMotion ? undefined : { x: [-12, 34, -12] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="174" y="96" width="76" height="62" rx="10" fill="#FDE68A" />
            <rect x="204" y="96" width="16" height="22" fill="#FF5C1A" />
            <rect x="186" y="130" width="34" height="16" rx="3" fill="#FFFFFF" />
            <rect x="190" y="134" width="20" height="3" rx="1.5" fill="#374151" />
            <rect x="190" y="140" width="14" height="2.5" rx="1.25" fill="#9CA3AF" />
          </motion.g>

          {/* Barcode scanner unit + live laser beam */}
          <rect x="278" y="42" width="72" height="72" rx="12" fill="#24222D" stroke="#3B384D" strokeWidth="2" />
          <rect x="292" y="58" width="5" height="38" fill="#E5E7EB" />
          <rect x="301" y="58" width="3" height="38" fill="#E5E7EB" />
          <rect x="308" y="58" width="7" height="38" fill="#E5E7EB" />
          <rect x="319" y="58" width="3" height="38" fill="#E5E7EB" />
          <rect x="326" y="58" width="6" height="38" fill="#E5E7EB" />
          <rect x="336" y="58" width="3" height="38" fill="#E5E7EB" />
          <motion.rect
            x="284"
            y="54"
            width="60"
            height="3.5"
            rx="1.75"
            fill="#FF5C1A"
            animate={reduceMotion ? undefined : { y: [0, 42, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      )

    case 'dispatch':
      return (
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-full" aria-hidden="true">
          {/* City warehouse blocks passing in background */}
          <motion.g
            animate={reduceMotion ? undefined : { x: [0, -70] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="40" y="72" width="44" height="70" rx="4" fill="#1D1C26" />
            <rect x="110" y="52" width="58" height="90" rx="4" fill="#22202B" />
            <rect x="220" y="68" width="48" height="74" rx="4" fill="#1D1C26" />
            <rect x="300" y="46" width="64" height="96" rx="4" fill="#22202B" />
            <rect x="390" y="72" width="44" height="70" rx="4" fill="#1D1C26" />
          </motion.g>

          {/* Highway surface + streaming dashes */}
          <rect x="16" y="142" width="348" height="28" rx="14" fill="#121117" stroke="#2D2B3B" strokeWidth="2" />
          <motion.line
            x1="28"
            y1="156"
            x2="352"
            y2="156"
            stroke="#FF5C1A"
            strokeWidth="3"
            strokeDasharray="18 16"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, 68] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
          />

          {/* Speed wind trails */}
          <motion.line
            x1="24"
            y1="82"
            x2="58"
            y2="82"
            stroke="#86EFAC"
            strokeWidth="3"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -14, 0], opacity: [0.3, 0.95, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.line
            x1="16"
            y1="98"
            x2="52"
            y2="98"
            stroke="#FF5C1A"
            strokeWidth="3"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -16, 0], opacity: [0.95, 0.3, 0.95] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Realistic Moving Semi-Truck positioned on highway (pure SVG) */}
          <g transform="translate(68, 48) scale(1.38)">
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : { x: [-6, 10, -6], y: [0, -1.5, 0] }
              }
              transition={{
                x: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 0.42, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <SemiTruckGroup reduceMotion={reduceMotion} />
            </motion.g>
          </g>
        </svg>
      )

    case 'global':
      return (
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Outer orbit rings */}
          <circle cx="190" cy="100" r="78" stroke="#2D2B3B" strokeWidth="1.8" strokeDasharray="6 6" />
          <ellipse
            cx="190"
            cy="100"
            rx="124"
            ry="38"
            stroke="#FF5C1A"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="6 6"
            transform="rotate(-14 190 100)"
          />

          {/* Globe */}
          <circle cx="190" cy="100" r="54" fill="#93C5FD" />
          <ellipse cx="190" cy="100" rx="26" ry="54" stroke="#1E3A8A" strokeWidth="2.5" fill="none" />
          <line x1="136" y1="100" x2="244" y2="100" stroke="#1E3A8A" strokeWidth="2.5" />
          <line x1="146" y1="72" x2="234" y2="72" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="146" y1="128" x2="234" y2="128" stroke="#1E3A8A" strokeWidth="2" />

          {/* Pulsing Lagos Origin + Global Destination Pins */}
          <circle cx="176" cy="104" r="6" fill="#FF5C1A" stroke="#FFFFFF" strokeWidth="2" />
          <motion.circle
            cx="176"
            cy="104"
            r="6"
            stroke="#FF5C1A"
            strokeWidth="2"
            fill="none"
            animate={reduceMotion ? undefined : { r: [6, 20], opacity: [0.9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
          <circle cx="206" cy="70" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="224" cy="112" r="5" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />

          {/* Orbiting Air Freight Beacon */}
          <motion.g
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '190px', originY: '100px' }}
          >
            <circle cx="190" cy="22" r="7" fill="#FF5C1A" />
            <circle cx="190" cy="22" r="3" fill="#FFFFFF" />
          </motion.g>

          {/* Route Badges */}
          <rect x="26" y="42" width="64" height="24" rx="12" fill="#24222D" stroke="#383548" strokeWidth="1.5" />
          <text x="58" y="57" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="10">
            LOS · NG
          </text>
          <rect x="290" y="136" width="64" height="24" rx="12" fill="#24222D" stroke="#383548" strokeWidth="1.5" />
          <text x="322" y="151" textAnchor="middle" fill="#86EFAC" fontFamily="sans-serif" fontWeight="700" fontSize="10">
            50+ HUBS
          </text>
        </svg>
      )

    case 'air':
      return (
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Passing clouds */}
          <motion.g
            animate={reduceMotion ? undefined : { x: [0, -56] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="46" y="40" width="64" height="18" rx="9" fill="#22202B" />
            <rect x="240" y="136" width="84" height="20" rx="10" fill="#22202B" />
            <rect x="360" y="56" width="56" height="16" rx="8" fill="#1D1C26" />
          </motion.g>

          {/* Dashed sky corridor */}
          <motion.path
            d="M32 154 Q146 116 266 84"
            stroke="#FF5C1A"
            strokeWidth="3"
            strokeDasharray="8 8"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, -32] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />

          {/* Cargo Airplane */}
          <g transform="translate(116, 42) rotate(-14) scale(1.85)">
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : { x: [-5, 9, -5], y: [3, -4, 3], rotate: [-2, 2.5, -2] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '40px', originY: '24px' }}
            >
              <rect x="6" y="18" width="76" height="18" rx="9" fill="#E5E7EB" />
              <path d="M10 18 L2 2 L18 2 L24 18 Z" fill="#FF5C1A" />
              <path d="M34 26 L56 46 L68 46 L52 26 Z" fill="#93C5FD" />
              <path d="M36 18 L52 4 L62 4 L48 18 Z" fill="#CBD5E1" />
              <path d="M70 21 C76 21, 80 24, 80 27 L70 27 Z" fill="#1F2937" />
              <circle cx="44" cy="25" r="2.2" fill="#1F2937" />
              <circle cx="52" cy="25" r="2.2" fill="#1F2937" />
              <circle cx="60" cy="25" r="2.2" fill="#1F2937" />
              <motion.circle
                cx="62"
                cy="44"
                r="2.5"
                fill="#FF5C1A"
                animate={reduceMotion ? undefined : { opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>
          </g>

          {/* Route tags */}
          <rect x="26" y="152" width="76" height="24" rx="12" fill="#24222D" stroke="#FF5C1A" strokeWidth="1.5" />
          <text x="64" y="167" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="10">
            LOS → LHR
          </text>
        </svg>
      )

    case 'sea':
      return (
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Harbor crane silhouette */}
          <path d="M48 148 V52 H112 M48 82 L84 52" stroke="#2A2838" strokeWidth="4" strokeLinecap="round" />

          {/* Rocking Container Vessel */}
          <g transform="translate(106, 46) scale(1.95)">
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -3, 0], rotate: [-2.2, 2.2, -2.2] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '42px', originY: '38px' }}
            >
              <rect x="14" y="4" width="24" height="11" rx="2" fill="#93C5FD" />
              <rect x="40" y="4" width="22" height="11" rx="2" fill="#FDE68A" />
              <rect x="8" y="17" width="28" height="11" rx="2" fill="#F59E0B" />
              <rect x="38" y="17" width="26" height="11" rx="2" fill="#86EFAC" />
              <rect x="64" y="8" width="11" height="20" rx="2" fill="#E5E7EB" />
              <path d="M0 30 H84 L74 45 H10 Z" fill="#2A2936" />
              <rect x="12" y="33" width="60" height="3" rx="1.5" fill="#FF5C1A" />
            </motion.g>
          </g>

          {/* Animated Ocean Waves */}
          <motion.line
            x1="28"
            y1="146"
            x2="352"
            y2="146"
            stroke="#93C5FD"
            strokeWidth="3.5"
            strokeDasharray="22 14"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, 72] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.line
            x1="54"
            y1="162"
            x2="326"
            y2="162"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeDasharray="16 18"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, -68] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      )

    case 'express':
      return (
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-full" aria-hidden="true">
          {/* City skyline blocks */}
          <rect x="30" y="66" width="32" height="76" rx="4" fill="#1D1C26" />
          <rect x="70" y="48" width="40" height="94" rx="4" fill="#22202B" />
          <rect x="120" y="76" width="30" height="66" rx="4" fill="#1D1C26" />

          {/* Destination GPS Pin ahead on the right */}
          <g transform="translate(306, 56)">
            <motion.circle
              cx="18"
              cy="48"
              r="5"
              stroke="#FF5C1A"
              strokeWidth="2"
              fill="none"
              animate={reduceMotion ? undefined : { r: [5, 18], opacity: [0.9, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.g
              animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M18 0 C8 0 0 8 0 18 C0 31 18 46 18 46 C18 46 36 31 36 18 C36 8 28 0 18 0 Z"
                fill="#FF5C1A"
              />
              <circle cx="18" cy="18" r="7" fill="#FFFFFF" />
            </motion.g>
          </g>

          {/* Express road */}
          <rect x="16" y="142" width="348" height="28" rx="14" fill="#121117" stroke="#2D2B3B" strokeWidth="2" />
          <motion.line
            x1="28"
            y1="156"
            x2="352"
            y2="156"
            stroke="#FF5C1A"
            strokeWidth="3"
            strokeDasharray="18 14"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, 64] }}
            transition={{ duration: 0.55, repeat: Infinity, ease: 'linear' }}
          />

          {/* High-speed wind lines */}
          <motion.line
            x1="18"
            y1="82"
            x2="58"
            y2="82"
            stroke="#FDE047"
            strokeWidth="3"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -16, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.line
            x1="24"
            y1="98"
            x2="64"
            y2="98"
            stroke="#86EFAC"
            strokeWidth="3"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -18, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Fast Express MOG Semi-Truck (pure SVG) */}
          <g transform="translate(56, 52) scale(1.32)">
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : { x: [-5, 14, -5], y: [0, -1.4, 0] }
              }
              transition={{
                x: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 0.32, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <SemiTruckGroup
                reduceMotion={reduceMotion}
                bodyColor="#86EFAC"
                cabColor="#F4F4F6"
                stripeColor="#FF5C1A"
                fast
              />
            </motion.g>
          </g>
        </svg>
      )
  }
}

interface ServicesSectionProps {
  onSelectMethod?: (method: ShippingMethodId) => void
}

export default function ServicesSection({ onSelectMethod }: ServicesSectionProps) {
  const scrollTrackRef = useRef<HTMLElement>(null)
  const reduceMotion = Boolean(useReducedMotion())
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  })

  const truckLeft = useTransform(scrollYProgress, [0, 1], ['8%', '92%'])
  const roadFillWidth = useTransform(scrollYProgress, [0, 1], ['8%', '92%'])

  useMotionValueEvent(scrollYProgress, 'change', latest => {
    const next = Math.min(services.length - 1, Math.max(0, Math.floor(latest * services.length)))
    if (next !== activeIndex) {
      setDirection(next > activeIndex ? 1 : -1)
      setActiveIndex(next)
    }
  })

  const jumpToStage = (idx: number) => {
    const el = scrollTrackRef.current
    if (!el) return
    const totalScrollable = el.offsetHeight - window.innerHeight
    const targetProgress = (idx + 0.35) / services.length
    const targetTop = el.offsetTop + totalScrollable * Math.min(1, Math.max(0, targetProgress))
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  const handleBookService = (method: ShippingMethodId) => {
    onSelectMethod?.(method)
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  const active = services[activeIndex]
  const ActiveIcon = active.Icon

  return (
    <section
      id="services"
      ref={scrollTrackRef}
      className="relative bg-[#121117] h-[420vh] overflow-x-clip"
    >
      {/* Sticky full-screen stage: 1 card visible per screen as user scrolls */}
      <div className="sticky top-0 min-h-[100dvh] lg:h-screen flex flex-col justify-center py-20 lg:py-24">
        <div className="container-wide w-full">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 lg:mb-7">
            <div>
              <div className="section-label mb-2">
                <span className="label-tag text-[#FF5C1A]">What We Do</span>
              </div>
              <h2 className="display-lg text-white">
                Logistics <span className="text-[#FF5C1A]">without limits.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2.5 self-start md:self-auto">
              <button
                type="button"
                aria-label="Previous service"
                disabled={activeIndex === 0}
                onClick={() => jumpToStage(Math.max(0, activeIndex - 1))}
                className="w-9 h-9 rounded-full bg-[#1F1E28] border border-white/[0.08] flex items-center justify-center text-white/75 hover:text-white hover:border-white/25 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="flex items-center gap-1.5 px-1">
                {services.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`View ${s.title}`}
                    onClick={() => jumpToStage(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeIndex
                        ? 'w-5 bg-[#FF5C1A]'
                        : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next service"
                disabled={activeIndex === services.length - 1}
                onClick={() => jumpToStage(Math.min(services.length - 1, activeIndex + 1))}
                className="w-9 h-9 rounded-full bg-[#1F1E28] border border-white/[0.08] flex items-center justify-center text-white/75 hover:text-white hover:border-white/25 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Scroll-Connected Freight Highway Bar */}
          <div className="surface rounded-2xl px-4 sm:px-6 pt-9 pb-4 mb-5 lg:mb-6 relative">
            <div className="relative h-8 flex items-center">
              <div className="absolute inset-x-0 h-4 rounded-full bg-[#121117] border border-white/[0.08]" />
              <div
                className="absolute inset-x-4 h-px border-t border-dashed border-white/20"
                aria-hidden="true"
              />
              <motion.div
                className="absolute left-0 h-1.5 rounded-full bg-[#FF5C1A]"
                style={{ width: roadFillWidth }}
              />

              {/* 6 Service Icon Nodes */}
              <div className="relative z-10 w-full grid grid-cols-6">
                {services.map((s, idx) => {
                  const isCurrent = idx === activeIndex
                  const isDone = idx < activeIndex
                  const NodeIcon = s.Icon
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => jumpToStage(idx)}
                      title={s.title}
                      aria-label={s.title}
                      className="flex flex-col items-center group"
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                          isCurrent
                            ? 'bg-[#FF5C1A] border-white text-white'
                            : isDone
                              ? 'bg-[#FF5C1A] border-[#FF5C1A] text-white'
                              : 'bg-[#22202B] border-white/20 text-white/60 group-hover:border-[#FF5C1A] group-hover:text-white'
                        }`}
                      >
                        <NodeIcon size={13} />
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Realistic Semi-Truck riding along the highway with scroll */}
              <motion.div
                aria-hidden="true"
                style={{ left: truckLeft }}
                className="absolute -top-8 -translate-x-1/2 z-20 pointer-events-none"
              >
                <RealisticSemiTruck
                  reduceMotion={reduceMotion}
                  className="w-20 sm:w-24 h-9 sm:h-11"
                />
              </motion.div>
            </div>
          </div>

          {/* Single Active Card Spotlight (1 Card Per Screen) */}
          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#1A1922] rounded-3xl p-5 sm:p-8 lg:p-10"
              >
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Left: Text & CTA */}
                  <div className="lg:col-span-6 order-2 lg:order-1">
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-flex items-center gap-1.5 font-heading font-bold text-xs px-3 py-1 rounded-full bg-[#FF5C1A] text-white">
                        <ActiveIcon size={13} />
                        {active.shortLabel}
                      </span>
                      <span className="font-body text-xs text-white/65 bg-[#24222D] border border-white/[0.08] rounded-full px-3 py-1">
                        {active.tag}
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white mb-3 leading-tight">
                      {active.title}
                    </h3>

                    <p className="font-body text-white/60 text-sm sm:text-base leading-relaxed mb-5 max-w-xl">
                      {active.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {active.highlights.map(h => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 font-body text-xs text-white/75 bg-[#22202B] border border-white/[0.07] rounded-full px-3 py-1.5"
                        >
                          <CheckCircle2 size={12} className="text-[#FF5C1A] flex-shrink-0" />
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleBookService(active.method)}
                        className="btn btn-primary px-6 py-3 text-sm font-semibold"
                      >
                        Book {active.title} <ArrowUpRight size={15} />
                      </button>
                      <span className="font-body text-xs text-white/40 hidden sm:inline">
                        Keep scrolling to explore next service
                      </span>
                    </div>
                  </div>

                  {/* Right: Large Animated Scene Stage */}
                  <div className="lg:col-span-6 order-1 lg:order-2">
                    <div className="w-full h-40 sm:h-52 lg:h-64 rounded-2xl bg-[#13121A] p-3 sm:p-5 flex items-center justify-center overflow-hidden">
                      <StageScene type={active.art} reduceMotion={reduceMotion} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
