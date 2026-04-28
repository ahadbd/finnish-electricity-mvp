import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { prisma } from "@/lib/prisma"
import { getFinnishSpotPrices } from "@/lib/getPrices"

const resend = new Resend(process.env.RESEND_API_KEY)

// Cron-triggered: send price digest emails
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization")
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { frequency } = await req.json().catch(() => ({ frequency: "daily" }))

    // Get subscribers matching this frequency
    const subscribers = await prisma.userPreference.findMany({
      where: {
        digestFrequency: frequency,
        isUnsubscribed: false,
      },
    })

    if (subscribers.length === 0) {
      return NextResponse.json({ sent: 0, message: "No subscribers" })
    }

    // Get current price data
    const data = await getFinnishSpotPrices()
    const avg = data.hours.reduce((a, b) => a + b.priceWithVat, 0) / (data.hours.length || 1)
    const min = Math.min(...data.hours.map(h => h.priceWithVat))
    const max = Math.max(...data.hours.map(h => h.priceWithVat))
    const cheapestHour = data.hours.reduce((a, b) => a.priceWithVat < b.priceWithVat ? a : b)

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sahkohinta.fi"
    const today = new Date().toLocaleDateString("fi-FI", { weekday: "long", day: "numeric", month: "long" })

    let sent = 0
    let failed = 0

    for (const sub of subscribers) {
      try {
        await resend.emails.send({
          from: "Sähköhinta.fi <noreply@sahkohinta.fi>",
          to: sub.email,
          subject: `⚡ Sähkön hinta tänään: ${avg.toFixed(2)} c/kWh — ${today}`,
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1">
            </head>
            <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f0f4f8; margin: 0; padding: 24px;">
              <div style="max-width: 520px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
                
                <!-- Header -->
                <div style="background: linear-gradient(135deg, #1e3a5f, #2563eb); padding: 32px 24px; text-align: center;">
                  <h1 style="color: white; font-size: 24px; margin: 0 0 8px;">⚡ Sähköhinta.fi</h1>
                  <p style="color: rgba(255,255,255,0.8); font-size: 14px; margin: 0;">${today}</p>
                </div>

                <!-- Price Summary -->
                <div style="padding: 24px;">
                  <div style="text-align: center; margin-bottom: 24px;">
                    <p style="color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 8px;">Keskihinta tänään</p>
                    <p style="font-size: 48px; font-weight: 900; color: ${avg < 5 ? '#16a34a' : avg < 12 ? '#f59e0b' : '#dc2626'}; margin: 0;">${avg.toFixed(2)}</p>
                    <p style="color: #94a3b8; font-size: 14px; margin: 0;">c/kWh (sis. ALV)</p>
                  </div>

                  <!-- Stats Grid -->
                  <div style="display: flex; gap: 12px; margin-bottom: 24px;">
                    <div style="flex: 1; background: #f0fdf4; border-radius: 12px; padding: 16px; text-align: center;">
                      <p style="color: #16a34a; font-size: 11px; text-transform: uppercase; margin: 0 0 4px;">Halvin</p>
                      <p style="font-size: 20px; font-weight: 800; color: #15803d; margin: 0;">${min.toFixed(2)}</p>
                      <p style="color: #86efac; font-size: 11px; margin: 4px 0 0;">klo ${cheapestHour.hour}:00</p>
                    </div>
                    <div style="flex: 1; background: #fef2f2; border-radius: 12px; padding: 16px; text-align: center;">
                      <p style="color: #dc2626; font-size: 11px; text-transform: uppercase; margin: 0 0 4px;">Kallein</p>
                      <p style="font-size: 20px; font-weight: 800; color: #b91c1c; margin: 0;">${max.toFixed(2)}</p>
                    </div>
                    <div style="flex: 1; background: #eff6ff; border-radius: 12px; padding: 16px; text-align: center;">
                      <p style="color: #2563eb; font-size: 11px; text-transform: uppercase; margin: 0 0 4px;">Kynnys</p>
                      <p style="font-size: 20px; font-weight: 800; color: #1d4ed8; margin: 0;">${sub.priceThreshold.toFixed(1)}</p>
                    </div>
                  </div>

                  ${avg < sub.priceThreshold ? `
                  <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
                    <p style="font-weight: 700; color: #16a34a; margin: 0;">✅ Hinta on alle kynnysarvon!</p>
                    <p style="color: #15803d; font-size: 13px; margin: 8px 0 0;">Nyt on hyvä aika käyttää sähkölaitteita.</p>
                  </div>` : `
                  <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
                    <p style="font-weight: 700; color: #dc2626; margin: 0;">⚠️ Hinta ylittää kynnysarvon</p>
                    <p style="color: #b91c1c; font-size: 13px; margin: 8px 0 0;">Halvin tunti on klo ${cheapestHour.hour}:00 (${cheapestHour.priceWithVat.toFixed(2)} c/kWh).</p>
                  </div>`}

                  <!-- CTA -->
                  <a href="${siteUrl}?utm_source=email&utm_medium=digest&utm_campaign=${frequency}" 
                     style="display: block; background: #2563eb; color: white; text-align: center; padding: 16px; border-radius: 12px; text-decoration: none; font-weight: 700; font-size: 16px;">
                    Katso tuntihinnat →
                  </a>
                </div>

                <!-- Footer -->
                <div style="padding: 16px 24px; background: #f8fafc; border-top: 1px solid #e2e8f0; text-align: center;">
                  <p style="color: #94a3b8; font-size: 11px; margin: 0;">
                    <a href="${siteUrl}/api/email/unsubscribe?token=${sub.token}" style="color: #94a3b8; text-decoration: underline;">Peruuta tilaus</a>
                    &nbsp;·&nbsp;
                    <a href="${siteUrl}/tietosuoja" style="color: #94a3b8; text-decoration: underline;">Tietosuoja</a>
                  </p>
                </div>
              </div>
            </body>
            </html>
          `,
        })
        sent++
      } catch (error) {
        console.error(`Failed to send to ${sub.email}:`, error)
        failed++
      }
    }

    return NextResponse.json({ sent, failed, avgPrice: avg })
  } catch (error) {
    console.error("Digest error:", error)
    return NextResponse.json({ error: "Failed to send digest" }, { status: 500 })
  }
}
