import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import crypto from "crypto"

export async function POST(req: Request) {
  try {
    const { type } = await req.json()
    const forwarded = req.headers.get("x-forwarded-for")
    const ip = forwarded?.split(",")[0]?.trim() || "unknown"
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16)

    await prisma.consentLog.create({
      data: { type, ipHash },
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Consent log error:", error)
    return NextResponse.json({ ok: true }) // Don't fail user experience
  }
}
