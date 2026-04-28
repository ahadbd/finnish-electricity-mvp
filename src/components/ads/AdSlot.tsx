"use client"

import { useEffect, useState } from "react"

interface AdSlotProps {
  name: string        // e.g. "above-chart", "sidebar-top"
  format?: "horizontal" | "vertical" | "rectangle" | "anchor"
  className?: string
}

/**
 * Conditionally renders a Google AdSense ad slot.
 * Only loads if: user has given advertising consent AND NEXT_PUBLIC_ADSENSE_CLIENT is set.
 * Premium users (future) will skip ads entirely.
 */
export default function AdSlot({ name, format = "rectangle", className = "" }: AdSlotProps) {
  const [canShow, setCanShow] = useState(false)
  const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

  useEffect(() => {
    // Check advertising consent
    try {
      const prefs = localStorage.getItem("cookie_preferences")
      if (prefs) {
        const parsed = JSON.parse(prefs)
        setCanShow(!!parsed.advertising && !!adClient)
      }
    } catch {
      setCanShow(false)
    }
  }, [adClient])

  if (!canShow) return null

  const sizeMap = {
    horizontal: { width: "100%", height: "90px" },
    vertical: { width: "300px", height: "600px" },
    rectangle: { width: "300px", height: "250px" },
    anchor: { width: "100%", height: "50px" },
  }

  const size = sizeMap[format]

  return (
    <div
      className={`flex items-center justify-center bg-slate-100/50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden ${className}`}
      style={{ minHeight: size.height }}
      data-ad-slot={name}
    >
      {/* In production: replace with real AdSense ins tag */}
      {/* 
      <ins className="adsbygoogle"
        style={{ display: "block", ...size }}
        data-ad-client={adClient}
        data-ad-slot={name}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      */}
      <div className="text-xs text-slate-400 dark:text-slate-600 font-medium py-4 text-center">
        <span className="opacity-60">Ad • {name}</span>
      </div>
    </div>
  )
}
