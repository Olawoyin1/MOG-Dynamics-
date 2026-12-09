import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, ArrowRight } from 'lucide-react'

interface FaqItem {
  id: string
  question: string
  answer: string
}

const faqs: FaqItem[] = [
  {
    id: 'transit-times',
    question: 'How long do international air and sea freight shipments take?',
    answer:
      'Priority international air freight typically arrives in 2 to 5 business days across UK, Europe, UAE, and North America corridors. Sea freight (FCL and LCL containers) generally takes 3 to 6 weeks depending on the port lane and vessel schedule.',
  },
  {
    id: 'local-delivery',
    question: 'Do you offer same-day delivery in Lagos and interstate dispatch?',
    answer:
      'Yes. We run dedicated dispatch riders and cargo vans for same-day delivery across Lagos (Ikeja, Victoria Island, Lekki, Mainland) as well as next-day express interstate freight to Abuja, Port Harcourt, Ibadan, and Kano.',
  },
  {
    id: 'customs-clearance',
    question: 'Do you handle customs clearance and export documentation?',
    answer:
      'Yes. Our clearing specialists handle airway bills, commercial invoices, packing lists, and customs compliance at both origin and destination ports (including MMIA Cargo Terminal, Apapa, and Tin Can) to keep your cargo moving without delays.',
  },
  {
    id: 'packaging',
    question: 'What items can I ship, and do you provide protective packaging?',
    answer:
      'We ship electronics, commercial inventory, textiles, industrial equipment, documents, and personal effects. Our Ikeja warehousing team provides export-grade crating, shrink-wrapping, moisture sealing, and IATA-compliant barcoding.',
  },
  {
    id: 'tracking',
    question: 'How do I track my shipment in real time?',
    answer:
      'Every booking receives a unique MOG tracking reference (for Export, Import, or Local). Enter it anytime in our Shipment Tracking section to view live transit milestones, current customs status, and estimated delivery windows.',
  },
  {
    id: 'pricing-payment',
    question: 'How are shipping rates calculated, and when do I pay?',
    answer:
      'No upfront payment is charged when you submit the online booking form. Our operations team reviews your cargo weight, dimensions, and shipping mode and confirms a transparent final quote with you within 24 hours before pickup.',
  },
]

export default function FaqSection() {
  const navigate = useNavigate()
  const [openId, setOpenId] = useState<string | null>(faqs[0].id)

  return (
    <section id="faq" className="section-gap overflow-hidden">
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="section-label">
              <span className="label-tag text-[#F59E0B]">FAQ</span>
            </div>

            <h2 className="display-lg text-white mb-1">Questions?</h2>
            <h2 className="display-lg text-[#F59E0B] mb-6">Answered.</h2>

            <p className="font-body text-white/55 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
              Everything you need to know about international shipping, customs clearance, local Lagos dispatch, and tracking with MOG Dynamics.
            </p>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="btn btn-primary text-sm px-6 py-3"
            >
              Contact Support <ArrowRight size={14} />
            </button>
          </div>

          {/* Right Column: Clean borderless, background-free FAQ items */}
          <div className="lg:col-span-7 flex flex-col gap-2">
            {faqs.map(item => {
              const isOpen = openId === item.id
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full text-left py-4 flex items-center justify-between gap-4 group"
                  >
                    <span
                      className={`font-heading font-bold text-base sm:text-lg leading-snug transition-colors ${
                        isOpen ? 'text-[#F59E0B]' : 'text-white group-hover:text-[#F59E0B]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`flex-shrink-0 transition-colors ${
                        isOpen ? 'text-[#F59E0B]' : 'text-white/60 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 font-body text-white/60 text-sm sm:text-base leading-relaxed max-w-2xl">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
