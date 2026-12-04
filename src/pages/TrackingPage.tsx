import { useSearchParams } from 'react-router-dom'
import TrackingSection from '../components/TrackingSection'
import type { TrackingTab } from '../components/Navigation'

function parseTab(val: string | null): TrackingTab {
  if (val === 'import' || val === 'local' || val === 'export') return val
  return 'export'
}

export default function TrackingPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = parseTab(searchParams.get('tab'))

  const handleTabChange = (tab: TrackingTab) => {
    setSearchParams({ tab }, { replace: true })
  }

  return (
    <main className="relative min-h-screen bg-[#16151D] pt-20">
      <TrackingSection selectedTab={activeTab} onTabChange={handleTabChange} />
    </main>
  )
}
