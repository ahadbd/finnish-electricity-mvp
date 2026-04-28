import { NextRequest, NextResponse } from "next/server"
import webpush from "web-push"
import { prisma } from "@/lib/prisma"
import { getFinnishSpotPrices } from "@/lib/getPrices"

// Cron-triggered: check current price and notify subscribers below threshold
export async function POST(req: NextRequest) {
  // Verify cron secret
  const authHeader = req.headers.get("authorization")
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    // Configure VAPID
    webpush.setVapidDetails(
      `mailto:${process.env.VAPID_EMAIL || "admin@sahkohinta.fi"}`,
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
      process.env.VAPID_PRIVATE_KEY!
    )

    // Get current price
    const data = await getFinnishSpotPrices()
    const now = new Date().getHours()
    const current = data.hours.find(h => h.hour === now) || data.hours[0]
    const currentPrice = current.priceWithVat

    // Default threshold: 5 c/kWh (free tier gets 1 alert)
    const DEFAULT_THRESHOLD = 5.0

    if (currentPrice > DEFAULT_THRESHOLD) {
      return NextResponse.json({ sent: 0, price: currentPrice, message: "Price above threshold" })
    }

    // Get all push subscriptions
    const subscriptions = await prisma.pushSubscription.findMany()

    const payload = JSON.stringify({
      title: `⚡ Sähkö nyt ${currentPrice.toFixed(2)} c/kWh`,
      body: `Hinta on alle ${DEFAULT_THRESHOLD} c/kWh — hyvä aika käyttää sähköä!`,
      icon: "/icon-192.png",
      badge: "/icon-72.png",
      url: "/",
      timestamp: Date.now(),
    })

    let sent = 0
    let failed = 0

    for (const sub of subscriptions) {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          payload
        )
        sent++
      } catch (error: unknown) {
        failed++
        // Remove expired/invalid subscriptions
        const statusCode = (error as { statusCode?: number })?.statusCode
        if (statusCode === 410 || statusCode === 404) {
          await prisma.pushSubscription.delete({ where: { id: sub.id } })
        }
      }
    }

    return NextResponse.json({ sent, failed, price: currentPrice })
  } catch (error) {
    console.error("Push send error:", error)
    return NextResponse.json({ error: "Failed to send notifications" }, { status: 500 })
  }
}
