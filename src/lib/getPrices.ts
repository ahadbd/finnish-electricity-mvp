import { unstable_cache } from "next/cache"

const VAT = 0.255

export const getFinnishSpotPrices = unstable_cache(async () => {
  try {
    const res = await fetch("https://api.spot-hinta.fi/Today", { 
      next: { revalidate: 3600 } 
    })
    
    if (!res.ok) throw new Error(`API fetch failed: ${res.status}`)
    
    const raw = await res.json()
    if (!Array.isArray(raw)) throw new Error("Invalid API response format")

    const hours = raw.map((h: { DateTime: string; PriceWithTax: number; PriceNoTax: number }) => {
      // API returns prices in EUR/kWh, we want c/kWh
      const priceEur = h.PriceWithTax ?? (h.PriceNoTax != null ? h.PriceNoTax * (1 + VAT) : 0)
      const priceCents = priceEur * 100
      const date = new Date(h.DateTime)
      
      return {
        hour: date.getHours(),
        displayTime: `${String(date.getHours()).padStart(2, '0')}:00`,
        priceWithVat: Math.round(priceCents * 100) / 100,
        status: (priceCents < 5 ? "Halpa" : priceCents <= 15 ? "Kohtalainen" : "Kallis") as "Halpa" | "Kohtalainen" | "Kallis"
      }
    })

    // Sort hours to be sure
    hours.sort((a, b) => a.hour - b.hour)

    let minAvg = Infinity
    let bestStart = 0
    
    for (let i = 0; i <= hours.length - 2; i++) {
      const avg = (hours[i].priceWithVat + hours[i+1].priceWithVat) / 2
      if (avg < minAvg) {
        minAvg = avg
        bestStart = i
      }
    }

    return {
      date: new Date().toISOString().split('T')[0],
      hours,
      cheapestWindow: {
        startHour: hours[bestStart]?.hour ?? 0,
        endHour: hours[bestStart + 1]?.hour ?? 0,
        avgPrice: Math.round(minAvg * 100) / 100
      }
    }
  } catch (error) {
    console.error("Price fetch error:", error)
    return {
      date: new Date().toISOString().split('T')[0],
      hours: Array.from({ length: 24 }, (_, i) => ({
        hour: i,
        displayTime: `${String(i).padStart(2, '0')}:00`,
        priceWithVat: 0,
        status: "Halpa" as const
      })),
      cheapestWindow: { startHour: 0, endHour: 0, avgPrice: 0 }
    }
  }
}, ["fi-prices"], { tags: ["prices"], revalidate: 3600 })
