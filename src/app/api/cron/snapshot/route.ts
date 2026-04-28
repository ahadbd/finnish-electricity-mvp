import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getFinnishSpotPrices } from "@/lib/getPrices"

// Cron-triggered: snapshot today's price statistics
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization")
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await getFinnishSpotPrices()

    if (!data.hours || data.hours.length === 0) {
      return NextResponse.json({ error: "No price data available" }, { status: 500 })
    }

    const prices = data.hours.map(h => h.priceWithVat)
    const avg = prices.reduce((a, b) => a + b, 0) / prices.length
    const min = Math.min(...prices)
    const max = Math.max(...prices)

    // Use start of today as the snapshot date
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const snapshot = await prisma.priceSnapshot.upsert({
      where: { date: today },
      update: { avgPrice: avg, minPrice: min, maxPrice: max },
      create: { date: today, avgPrice: avg, minPrice: min, maxPrice: max },
    })

    return NextResponse.json({ snapshot })
  } catch (error) {
    console.error("Price snapshot error:", error)
    return NextResponse.json({ error: "Failed to create snapshot" }, { status: 500 })
  }
}
