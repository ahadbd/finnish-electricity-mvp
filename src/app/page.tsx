import { getFinnishSpotPrices } from "@/lib/getPrices"
import StatusBadge from "@/components/ui/StatusBadge"
import PriceChart from "@/components/ui/PriceChart"
import SaunaTimer from "@/components/ui/SaunaTimer"
import AffiliateSidebar from "@/components/affiliate/AffiliateSidebar"
import SavingsCalculator from "@/components/ui/SavingsCalculator"
import PlanComparison from "@/components/ui/PlanComparison"
import NewsletterSignup from "@/components/ui/NewsletterSignup"
import FAQ from "@/components/ui/FAQ"
import JsonLd from "@/components/seo/JsonLd"
import AdSlot from "@/components/ads/AdSlot"
import ProviderComparisonTable from "@/components/affiliate/ProviderComparisonTable"
import PriceAlertBanner from "@/components/ui/PriceAlertBanner"

import { Hero } from "@/components/ui/Hero"

export default async function HomePage() {
  const data = await getFinnishSpotPrices()
  const now = new Date().getHours()
  const current = data.hours.find(h => h.hour === now) || data.hours[0]
  const avg = data.hours.reduce((a,b) => a + b.priceWithVat, 0) / (data.hours.length || 1)
  
  return (
    <>
      <JsonLd />
      <div className="space-y-10 pb-20">
        <Hero />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            <StatusBadge current={current} />
            
            {/* Ad: Above Chart — high-visibility leaderboard */}
            <AdSlot name="above-chart" format="horizontal" />
            
            <PriceChart data={data.hours} />
          </div>

          <aside className="space-y-8 lg:sticky lg:top-24">
            {/* Ad: Sidebar Top — premium position */}
            <AdSlot name="sidebar-top" format="rectangle" />
            <SaunaTimer window={data.cheapestWindow} />
            <SavingsCalculator spotAvg={avg} />
            <AffiliateSidebar />
            <PriceAlertBanner />
          </aside>
        </div>

        <div className="pt-4">
          <PlanComparison />
        </div>

        {/* Provider Comparison — highest-converting affiliate element */}
        <ProviderComparisonTable />

        {/* Ad: In-Content — between sections */}
        <AdSlot name="in-content" format="horizontal" />

        <div className="pt-4">
          <NewsletterSignup />
        </div>

        <FAQ />
      </div>
    </>
  )
}
