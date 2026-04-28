import { getFinnishSpotPrices } from "@/lib/getPrices"
import PriceChart from "@/components/ui/PriceChart"
import StatusBadge from "@/components/ui/StatusBadge"
import SavingsCalculator from "@/components/ui/SavingsCalculator"
import AffiliateSidebar from "@/components/affiliate/AffiliateSidebar"
import CityContent from "@/components/ui/CityContent"

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city: cityRaw } = await params
  const city = cityRaw.charAt(0).toUpperCase() + cityRaw.slice(1)
  return {
    title: `Sähkön hinta ${city} - Katso pörssisähkön hinta nyt`,
    description: `Paljonko sähkö maksaa paikassa ${city}? Katso reaaliaikainen pörssisähkön hinta, ennuste ja parhaat sähkösopimukset kohteessa ${city}.`,
  }
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: cityRaw } = await params
  const city = cityRaw.charAt(0).toUpperCase() + cityRaw.slice(1)
  const data = await getFinnishSpotPrices()
  const now = new Date().getHours()
  const current = data.hours.find(h => h.hour === now) || data.hours[0]
  const avg = data.hours.reduce((a,b) => a + b.priceWithVat, 0) / (data.hours.length || 1)

  return (
    <div className="space-y-8">
      <CityContent city={city} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <StatusBadge current={current} />
          
          <div className="glass-card p-6 rounded-[2rem] border border-white/40 dark:border-white/10">
            <PriceChart data={data.hours} />
          </div>
        </div>

        <aside className="space-y-6">
          <AffiliateSidebar />
          <SavingsCalculator spotAvg={avg} />
        </aside>
      </div>
    </div>
  )
}
