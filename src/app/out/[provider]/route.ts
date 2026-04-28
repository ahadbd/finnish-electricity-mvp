import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import crypto from "crypto"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider: providerRaw } = await params
  const providerName = providerRaw.toLowerCase()
  
  try {
    // 1. Find provider in DB
    const provider = await prisma.provider.findFirst({
      where: {
        name: {
          equals: providerName,
          mode: "insensitive"
        }
      }
    })

    // 2. Log click with GDPR-compliant hashed IP
    const forwarded = request.headers.get("x-forwarded-for")
    const ip = forwarded?.split(",")[0]?.trim() || "unknown"
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16)
    
    prisma.clickLog.create({
      data: {
        provider: providerName,
        ipHash,
      }
    }).catch(e => console.error("Click log error:", e))

    // 3. Build redirect URL with UTM tracking params
    const baseUrl = provider?.link || "https://www.sahko-vertailu.fi"
    const url = new URL(baseUrl)
    url.searchParams.set("utm_source", "sahkohinta")
    url.searchParams.set("utm_medium", "affiliate")
    url.searchParams.set("utm_campaign", "sidebar")
    url.searchParams.set("utm_content", providerName)

    return NextResponse.redirect(url.toString())
  } catch (error) {
    console.error("Redirect error:", error)
    return NextResponse.redirect("https://www.sahko-vertailu.fi")
  }
}
