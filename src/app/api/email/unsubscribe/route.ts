import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token")

  if (!token) {
    return NextResponse.json({ error: "Token required" }, { status: 400 })
  }

  try {
    await prisma.userPreference.update({
      where: { token },
      data: { isUnsubscribed: true },
    })

    // Redirect to a simple confirmation page
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    return NextResponse.redirect(`${siteUrl}?unsubscribed=true`)
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 404 })
  }
}
