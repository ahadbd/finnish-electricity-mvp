import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET: Retrieve historical price snapshots
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const days = parseInt(searchParams.get("days") || "30")
    const limit = Math.min(Math.max(days, 7), 365)

    const since = new Date()
    since.setDate(since.getDate() - limit)

    const snapshots = await prisma.priceSnapshot.findMany({
      where: { date: { gte: since } },
      orderBy: { date: "asc" },
      select: {
        date: true,
        avgPrice: true,
        minPrice: true,
        maxPrice: true,
      },
    })

    return NextResponse.json({ snapshots, count: snapshots.length })
  } catch (error) {
    console.error("History fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 })
  }
}
