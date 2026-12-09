import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

function LeftLogisticsIllustration({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative w-full max-w-[340px] mx-auto select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 360 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Flat matte backdrop circles */}
        <circle cx="145" cy="186" r="78" fill="#1A1923" />
        <circle cx="256" cy="292" r="48" fill="#1A1923" />

        {/* Dashed flight trajectory behind the cargo airplane (matches mobile streaming style) */}
        <motion.path
          d="M84 56 Q128 42 168 34"
          stroke="#FF5C1A"
          strokeWidth="2"
          strokeDasharray="4 6"
          strokeLinecap="round"
          animate={reduceMotion ? undefined : { strokeDashoffset: [0, -20] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        />

        {/* Real Cargo Airplane (flies smoothly in from left screen edge, then gently hovers) */}
        <g transform="translate(144, 6) rotate(-8)">
          <motion.g
            initial={reduceMotion ? false : { x: -320, y: 52, opacity: 0, rotate: -10 }}
            animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: '56px', originY: '32px' }}
          >
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [-6, 10, -6],
                      y: [3, -5, 3],
                      rotate: [-2, 2.5, -2],
                    }
              }
              transition={{ duration: 4.2, delay: 1.75, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '56px', originY: '32px' }}
            >
              <image
                href="/Images/pngtree-a-white-cargo-plane.png"
                x="0"
                y="0"
                width="116"
                height="65"
                preserveAspectRatio="xMidYMid meet"
              />
            </motion.g>
          </motion.g>
        </g>

        {/* Shipping Waybill / Customs Manifest (mid-left) */}
        <g transform="translate(22, 106) rotate(-3)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="0" y="8" width="132" height="162" rx="14" fill="#FDEFB2" />
            <rect x="10" y="20" width="112" height="140" rx="8" fill="#FFFFFF" />
            <rect x="42" y="0" width="48" height="16" rx="6" fill="#2B2A38" />
            <circle cx="66" cy="8" r="3" fill="#9CA3AF" />

            {/* Route Header: LOS -> LHR */}
            <rect x="20" y="32" width="32" height="16" rx="4" fill="#FF5C1A" />
            <text x="36" y="43" textAnchor="middle" fill="#121117" fontFamily="sans-serif" fontWeight="800" fontSize="8.5">
              LOS
            </text>
            <motion.path
              d="M56 40 H74 M70 36 L74 40 L70 44"
              stroke="#FF5C1A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={reduceMotion ? undefined : { x: [-2, 2, -2] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="78" y="32" width="34" height="16" rx="4" fill="#1F2937" />
            <text x="95" y="43" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="8.5">
              LHR
            </text>

            <rect x="20" y="57" width="92" height="2" rx="1" fill="#F3F4F6" />

            <rect x="20" y="68" width="18" height="18" rx="4" stroke="#6EE7B7" strokeWidth="2.5" fill="#ECFDF5" />
            <motion.path
              d="M24.5 77 L27.5 80 L33.5 73"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="46" y="72" width="56" height="5" rx="2.5" fill="#D1D5DB" />
            <rect x="46" y="80" width="36" height="3.5" rx="1.75" fill="#E5E7EB" />

            <rect x="20" y="94" width="18" height="18" rx="4" stroke="#6EE7B7" strokeWidth="2.5" fill="#ECFDF5" />
            <motion.path
              d="M24.5 103 L27.5 106 L33.5 99"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.2, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="46" y="98" width="48" height="5" rx="2.5" fill="#D1D5DB" />
            <rect x="46" y="106" width="30" height="3.5" rx="1.75" fill="#E5E7EB" />

            {/* Barcode strip + live scanner beam */}
            <rect x="20" y="124" width="92" height="24" rx="4" fill="#F3F4F6" />
            <rect x="27" y="129" width="3" height="14" fill="#374151" />
            <rect x="33" y="129" width="1.5" height="14" fill="#374151" />
            <rect x="38" y="129" width="4" height="14" fill="#374151" />
            <rect x="45" y="129" width="2" height="14" fill="#374151" />
            <rect x="50" y="129" width="5" height="14" fill="#374151" />
            <rect x="58" y="129" width="2" height="14" fill="#374151" />
            <rect x="63" y="129" width="3.5" height="14" fill="#374151" />
            <rect x="70" y="129" width="1.5" height="14" fill="#374151" />
            <rect x="75" y="129" width="4.5" height="14" fill="#374151" />
            <rect x="83" y="129" width="2" height="14" fill="#374151" />
            <rect x="88" y="129" width="3" height="14" fill="#374151" />
            <rect x="94" y="129" width="2" height="14" fill="#374151" />
            <rect x="99" y="129" width="4" height="14" fill="#374151" />
            <motion.rect
              x="24"
              y="127"
              width="2.5"
              height="18"
              rx="1.25"
              fill="#FF5C1A"
              animate={reduceMotion ? undefined : { x: [0, 82, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.g>
        </g>

        {/* Global Network Globe (mid-right, wide spacing from waybill) */}
        <g transform="translate(238, 108)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="24" cy="24" r="22" fill="#93C5FD" />
            <ellipse cx="24" cy="24" rx="11" ry="22" stroke="#1E3A8A" strokeWidth="2" fill="none" />
            <line x1="2" y1="24" x2="46" y2="24" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="6" y1="13" x2="42" y2="13" stroke="#1E3A8A" strokeWidth="1.6" />
            <line x1="6" y1="35" x2="42" y2="35" stroke="#1E3A8A" strokeWidth="1.6" />
            <motion.g
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '24px', originY: '24px' }}
            >
              <circle cx="24" cy="-3" r="4" fill="#FF5C1A" />
            </motion.g>
          </motion.g>
        </g>

        {/* Sealed Cardboard Cargo Parcel (lower-right) */}
        <g transform="translate(204, 198) rotate(5)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, 4, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '48px', originY: '36px' }}
          >
            <image
              href="/Images/cargo-package-delivery-box-box.png"
              x="0"
              y="0"
              width="96"
              height="72"
              preserveAspectRatio="xMidYMid meet"
            />
          </motion.g>
        </g>

        {/* Cargo Container Tag (bottom-left, well below waybill) */}
        <g transform="translate(72, 298) rotate(-10)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 3.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="0" y="0" width="84" height="44" rx="8" fill="#23212E" stroke="#343145" strokeWidth="1.5" />
            <rect x="12" y="10" width="4" height="24" rx="2" fill="#3B384D" />
            <rect x="22" y="10" width="4" height="24" rx="2" fill="#3B384D" />
            <rect x="32" y="10" width="4" height="24" rx="2" fill="#3B384D" />
            <rect x="42" y="10" width="4" height="24" rx="2" fill="#3B384D" />
            <rect x="54" y="14" width="18" height="16" rx="3" fill="#FF5C1A" />
          </motion.g>
        </g>

        {/* Accent dots & twinkling sparkles in clear space */}
        <circle cx="302" cy="76" r="5" fill="#FACC15" />
        <circle cx="312" cy="296" r="7" fill="#A7F3D0" />
        <motion.path
          d="M204 78 L207 85 L214 88 L207 91 L204 98 L201 91 L194 88 L201 85 Z"
          fill="#FDE047"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '204px', originY: '88px' }}
        />
        <motion.path
          d="M196 326 L198 331 L203 333 L198 335 L196 340 L194 335 L189 333 L194 331 Z"
          fill="#FACC15"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.1, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '196px', originY: '333px' }}
        />
      </svg>
    </motion.div>
  )
}

function RightLogisticsIllustration({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative w-full max-w-[340px] mx-auto select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 360 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Flat matte backdrop circles */}
        <circle cx="192" cy="178" r="76" fill="#1A1923" />
        <circle cx="114" cy="288" r="46" fill="#1A1923" />

        {/* Live GPS Location Pin with radar ping (top-left) */}
        <g transform="translate(56, 28) rotate(-10)">
          <motion.circle
            cx="22"
            cy="52"
            r="6"
            stroke="#FF5C1A"
            strokeWidth="2"
            fill="none"
            animate={reduceMotion ? undefined : { r: [4, 16], opacity: [0.9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M22 0 C10 0 0 10 0 22 C0 37 22 54 22 54 C22 54 44 37 44 22 C44 10 34 0 22 0 Z"
              fill="#FF5C1A"
            />
            <circle cx="22" cy="22" r="9" fill="#FFFFFF" />
          </motion.g>
        </g>

        {/* Sea Freight Container Ship (top-right, generous spacing from GPS pin) */}
        <g transform="translate(178, -6) rotate(4)">
          <motion.g
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -2.5, 0],
                    rotate: [-2.2, 2.2, -2.2],
                  }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '64px', originY: '54px' }}
          >
            <image
              href="/Images/secret-tourism-traveling-the-world-on-a-cargo-ship-logistics.png"
              x="0"
              y="0"
              width="128"
              height="108"
              preserveAspectRatio="xMidYMid meet"
            />
          </motion.g>
          <motion.line
            x1="14"
            y1="96"
            x2="116"
            y2="96"
            stroke="#93C5FD"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, 36] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
        </g>

        {/* Live Route Tracking Bubble (mid-right, well above the truck cab) */}
        <g transform="translate(242, 114)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="0" y="0" width="78" height="34" rx="17" fill="#D1FAE5" />
            <path d="M12 28 L4 36 L20 32 Z" fill="#D1FAE5" />
            <circle cx="18" cy="17" r="4" fill="#10B981" />
            <line x1="22" y1="17" x2="56" y2="17" stroke="#6EE7B7" strokeWidth="2.5" strokeDasharray="3 3" />
            <circle cx="60" cy="17" r="4" fill="#10B981" />
            <motion.circle
              cx="18"
              cy="17"
              r="4.2"
              fill="#FF5C1A"
              animate={reduceMotion ? undefined : { cx: [18, 60, 18] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.g>
        </g>

        {/* Express Delivery Truck (Centerpiece with clear runway space) */}
        <g transform="translate(32, 142)">
          <line x1="-14" y1="102" x2="262" y2="102" stroke="#2D2B3B" strokeWidth="2.5" strokeLinecap="round" />
          <motion.line
            x1="-10"
            y1="102"
            x2="258"
            y2="102"
            stroke="#FF5C1A"
            strokeWidth="2.5"
            strokeDasharray="12 14"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, 52] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          />

          <motion.line
            x1="-22"
            y1="42"
            x2="-4"
            y2="42"
            stroke="#86EFAC"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -10, 0], opacity: [0.3, 0.95, 0.3] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.line
            x1="-28"
            y1="58"
            x2="-6"
            y2="58"
            stroke="#86EFAC"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -12, 0], opacity: [0.9, 0.3, 0.9] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.g
            initial={reduceMotion ? false : { x: 340, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [-3, 5, -3],
                      y: [0, -1.6, 0],
                    }
              }
              transition={{
                x: { duration: 3.4, delay: 1.85, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 0.42, delay: 1.85, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <image
                href="/Images/white-delivery-truck.webp"
                x="0"
                y="0"
                width="248"
                height="126"
                preserveAspectRatio="xMidYMid meet"
              />
            </motion.g>
          </motion.g>
        </g>

        {/* Customs Clearance Shield (bottom-left, clear spacing below road) */}
        <g transform="translate(76, 276)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -3.5, 0] }}
            transition={{ duration: 3.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M24 2 L44 10 V24 C44 37 35 46 24 50 C13 46 4 37 4 24 V10 Z"
              fill="#23212E"
              stroke="#6EE7B7"
              strokeWidth="2.5"
            />
            <motion.path
              d="M16 25 L22 31 L33 19"
              stroke="#6EE7B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={reduceMotion ? undefined : { scale: [0.95, 1.08, 0.95] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '24px', originY: '25px' }}
            />
          </motion.g>
        </g>

        {/* Warehouse / Stacked Freight Crates (bottom-right, clear separation) */}
        <g transform="translate(204, 266) rotate(4)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 4, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <image
              href="/Images/cargo-package-delivery-box-box.png"
              x="0"
              y="0"
              width="98"
              height="74"
              preserveAspectRatio="xMidYMid meet"
            />
          </motion.g>
        </g>

        {/* Accent dots & twinkling sparkles in clear space */}
        <circle cx="152" cy="30" r="5" fill="#FDE68A" />
        <circle cx="310" cy="100" r="6" fill="#93C5FD" />
        <motion.path
          d="M46 242 L48.5 248 L54.5 250.5 L48.5 253 L46 259 L43.5 253 L37.5 250.5 L43.5 248 Z"
          fill="#FDE047"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '46px', originY: '250px' }}
        />
        <motion.path
          d="M312 318 L314 323 L319 325 L314 327 L312 332 L310 327 L305 325 L310 323 Z"
          fill="#A7F3D0"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '312px', originY: '325px' }}
        />
      </svg>
    </motion.div>
  )
}

function MobileLogisticsIllustration({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="lg:hidden w-full max-w-[350px] mx-auto mb-6 select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 380 155"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Dashed flight trajectory line behind the cargo airplane (same as web) */}
        <motion.path
          d="M12 62 Q40 48 68 38"
          stroke="#FF5C1A"
          strokeWidth="2"
          strokeDasharray="4 6"
          strokeLinecap="round"
          animate={reduceMotion ? undefined : { strokeDashoffset: [0, -20] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        />

        {/* Real Cargo Airplane (flies in from left screen edge, then hovers) */}
        <g transform="translate(46, 6) rotate(-8) scale(0.84)">
          <motion.g
            initial={reduceMotion ? false : { x: -210, y: 32, opacity: 0, rotate: -10 }}
            animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: '56px', originY: '32px' }}
          >
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [-6, 10, -6],
                      y: [3, -5, 3],
                      rotate: [-2, 2.5, -2],
                    }
              }
              transition={{ duration: 4.2, delay: 1.65, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '56px', originY: '32px' }}
            >
              <image
                href="/Images/pngtree-a-white-cargo-plane.png"
                x="0"
                y="0"
                width="116"
                height="65"
                preserveAspectRatio="xMidYMid meet"
              />
            </motion.g>
          </motion.g>
        </g>

        {/* Sealed Cardboard Cargo Parcel (lower-left, same as web) */}
        <g transform="translate(22, 86) rotate(-5)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, 4, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '38px', originY: '29px' }}
          >
            <image
              href="/Images/cargo-package-delivery-box-box.png"
              x="0"
              y="0"
              width="76"
              height="58"
              preserveAspectRatio="xMidYMid meet"
            />
          </motion.g>
        </g>

        {/* Express Delivery Truck (exact same artwork, wind lines, headlight beam & streaming road as web) */}
        <g transform="translate(116, 60) scale(0.92)">
          <line x1="-22" y1="68" x2="180" y2="68" stroke="#2D2B3B" strokeWidth="2.5" strokeLinecap="round" />
          <motion.line
            x1="-18"
            y1="68"
            x2="176"
            y2="68"
            stroke="#FF5C1A"
            strokeWidth="2.5"
            strokeDasharray="12 14"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, 52] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          />

          <motion.line
            x1="-26"
            y1="26"
            x2="-8"
            y2="26"
            stroke="#86EFAC"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -10, 0], opacity: [0.3, 0.95, 0.3] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.line
            x1="-32"
            y1="38"
            x2="-10"
            y2="38"
            stroke="#86EFAC"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { x: [0, -12, 0], opacity: [0.9, 0.3, 0.9] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.g
            initial={reduceMotion ? false : { x: 240, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [-3, 5, -3],
                      y: [0, -1.6, 0],
                    }
              }
              transition={{
                x: { duration: 3.4, delay: 1.75, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 0.42, delay: 1.75, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <image
                href="/Images/white-delivery-truck.webp"
                x="0"
                y="0"
                width="172"
                height="88"
                preserveAspectRatio="xMidYMid meet"
              />
            </motion.g>
          </motion.g>
        </g>

        {/* Live GPS Location Pin with radar ping (top-center/right, same as web) */}
        <g transform="translate(216, 12) rotate(-10) scale(0.78)">
          <motion.circle
            cx="22"
            cy="52"
            r="6"
            stroke="#FF5C1A"
            strokeWidth="2"
            fill="none"
            animate={reduceMotion ? undefined : { r: [4, 16], opacity: [0.9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M22 0 C10 0 0 10 0 22 C0 37 22 54 22 54 C22 54 44 37 44 22 C44 10 34 0 22 0 Z"
              fill="#FF5C1A"
            />
            <circle cx="22" cy="22" r="9" fill="#FFFFFF" />
          </motion.g>
        </g>

        {/* Live Route Tracking Bubble (top-right, same as web) */}
        <g transform="translate(274, 48) scale(0.92)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="0" y="0" width="78" height="34" rx="17" fill="#D1FAE5" />
            <path d="M12 28 L4 36 L20 32 Z" fill="#D1FAE5" />
            <circle cx="18" cy="17" r="4" fill="#10B981" />
            <line x1="22" y1="17" x2="56" y2="17" stroke="#6EE7B7" strokeWidth="2.5" strokeDasharray="3 3" />
            <circle cx="60" cy="17" r="4" fill="#10B981" />
            <motion.circle
              cx="18"
              cy="17"
              r="4.2"
              fill="#FF5C1A"
              animate={reduceMotion ? undefined : { cx: [18, 60, 18] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.g>
        </g>

        {/* Accent dots & sparkles */}
        <circle cx="316" cy="18" r="5.5" fill="#93C5FD" />
        <motion.path
          d="M150 18 L152.5 24 L158.5 26.5 L152.5 29 L150 35 L147.5 29 L141.5 26.5 L147.5 24 Z"
          fill="#FDE047"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '150px', originY: '26px' }}
        />
        <motion.path
          d="M348 92 L350 96.5 L354.5 98.5 L350 100.5 L348 105 L346 100.5 L341.5 98.5 L346 96.5 Z"
          fill="#A7F3D0"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '348px', originY: '98px' }}
        />
        <motion.path
          d="M286 132 L288 136.5 L292.5 138.5 L288 140.5 L286 145 L284 140.5 L279.5 138.5 L284 136.5 Z"
          fill="#FACC15"
          animate={reduceMotion ? undefined : { scale: [0.85, 1.2, 0.85], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.1, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '286px', originY: '138px' }}
        />
      </svg>
    </motion.div>
  )
}

export default function HeroSection() {
  const navigate = useNavigate()
  const reduceMotion = Boolean(useReducedMotion())

  return (
    <section
      id="home"
      className="relative lg:min-h-screen flex items-center justify-center bg-[#121117] pt-28 pb-16 lg:pt-24 lg:pb-16 overflow-hidden"
    >
      <div className="container-wide max-w-[1380px] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_260px] xl:grid-cols-[320px_1fr_320px] items-center gap-8 lg:gap-6 xl:gap-10">
          {/* Left animated logistics illustration */}
          <div className="hidden lg:block">
            <LeftLogisticsIllustration reduceMotion={reduceMotion} />
          </div>

          {/* Center headline & pill CTAs (arrive sequentially after plane & truck enter) */}
          <div className="text-center max-w-3xl mx-auto px-1 min-w-0">
            {/* Mobile compact animated illustration cluster above headline */}
            <MobileLogisticsIllustration reduceMotion={reduceMotion} />

            <h1
              className="font-heading font-black tracking-[-0.04em] leading-[1.08] text-[clamp(1.72rem,6.5vw,2.35rem)] lg:text-[clamp(1.85rem,4.05vw,3.55rem)] text-white mb-4"
              style={{ fontWeight: 900 }}
            >
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="block whitespace-nowrap"
              >
                Ship Local. Move Global.
              </motion.span>
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 1.72, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Delivered Right.
              </motion.span>
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-white/65 text-sm sm:text-base leading-relaxed max-w-[330px] sm:max-w-md mx-auto mb-8"
            >
              Import, export, and local freight from Lagos to 50+ countries. Tracked live from pickup to doorstep.
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <motion.button
                type="button"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => navigate('/booking')}
                className="btn btn-primary w-[220px] sm:w-auto px-7 py-3.5 text-sm font-semibold"
              >
                Book now
              </motion.button>
              <motion.button
                type="button"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.42, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => navigate('/tracking')}
                className="btn btn-ghost w-[220px] sm:w-auto px-7 py-3.5 text-sm font-semibold"
              >
                Track a shipment
              </motion.button>
            </div>
          </div>

          {/* Right animated logistics illustration */}
          <div className="hidden lg:block">
            <RightLogisticsIllustration reduceMotion={reduceMotion} />
          </div>
        </div>
      </div>
    </section>
  )
}
