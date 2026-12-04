import { useSearchParams } from 'react-router-dom'
import BookingSection from '../components/BookingSection'
import type { ShippingMethodId } from '../components/ServicesSection'

function parseMethod(val: string | null): ShippingMethodId {
  if (val === 'air' || val === 'sea' || val === 'road') return val
  return 'air'
}

export default function BookingPage() {
  const [searchParams] = useSearchParams()
  const preselectedMethod = parseMethod(searchParams.get('method'))

  return (
    <main className="relative min-h-screen bg-[#121117] pt-20">
      <BookingSection preselectedMethod={preselectedMethod} />
    </main>
  )
}
