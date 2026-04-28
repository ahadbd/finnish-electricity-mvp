import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// POST: Subscribe to push notifications
export async function POST(req: NextRequest) {
  try {
    const { endpoint, keys, threshold } = await req.json()

    if (!endpoint || !keys?.p256dh || !keys?.auth) {
      return NextResponse.json({ error: "Invalid subscription data" }, { status: 400 })
    }

    // Upsert push subscription
    await prisma.pushSubscription.upsert({
      where: { endpoint },
      update: {
        p256dh: keys.p256dh,
        auth: keys.auth,
      },
      create: {
        endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Push subscription error:", error)
    return NextResponse.json({ error: "Failed to save subscription" }, { status: 500 })
  }
}

// DELETE: Unsubscribe
export async function DELETE(req: NextRequest) {
  try {
    const { endpoint } = await req.json()
    await prisma.pushSubscription.delete({ where: { endpoint } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed to remove subscription" }, { status: 500 })
  }
}
