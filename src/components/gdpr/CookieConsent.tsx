"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, X } from "lucide-react"
import { useTranslation } from "@/providers/LanguageProvider"

type ConsentState = "pending" | "accepted" | "rejected" | "customized"

interface ConsentPreferences {
  necessary: boolean
  analytics: boolean
  advertising: boolean
}

const CONSENT_KEY = "cookie_consent"
const CONSENT_PREFS_KEY = "cookie_preferences"

export default function CookieConsent() {
  const { t } = useTranslation()
  const [state, setState] = useState<ConsentState>("pending")
  const [showDetails, setShowDetails] = useState(false)
  const [prefs, setPrefs] = useState<ConsentPreferences>({
    necessary: true,
    analytics: false,
    advertising: false,
  })

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY)
    if (saved) {
      setState(saved as ConsentState)
      const savedPrefs = localStorage.getItem(CONSENT_PREFS_KEY)
      if (savedPrefs) setPrefs(JSON.parse(savedPrefs))
    }
  }, [])

  // Load scripts based on consent
  useEffect(() => {
    if (state === "accepted" || state === "customized") {
      const savedPrefs = localStorage.getItem(CONSENT_PREFS_KEY)
      const p: ConsentPreferences = savedPrefs ? JSON.parse(savedPrefs) : prefs

      if (p.analytics) loadGA4()
      if (p.advertising) loadAdSense()

      // Log consent
      logConsent(state)
    }
  }, [state])

  const acceptAll = () => {
    const all: ConsentPreferences = { necessary: true, analytics: true, advertising: true }
    setPrefs(all)
    localStorage.setItem(CONSENT_KEY, "accepted")
    localStorage.setItem(CONSENT_PREFS_KEY, JSON.stringify(all))
    setState("accepted")
  }

  const rejectAll = () => {
    const minimal: ConsentPreferences = { necessary: true, analytics: false, advertising: false }
    setPrefs(minimal)
    localStorage.setItem(CONSENT_KEY, "rejected")
    localStorage.setItem(CONSENT_PREFS_KEY, JSON.stringify(minimal))
    setState("rejected")
  }

  const saveCustom = () => {
    localStorage.setItem(CONSENT_KEY, "customized")
    localStorage.setItem(CONSENT_PREFS_KEY, JSON.stringify(prefs))
    setState("customized")
  }

  if (state !== "pending") return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
      >
        <div className="max-w-4xl mx-auto bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/30 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">{t("consent.title")}</h3>
                <p className="text-slate-400 text-sm mt-1 leading-relaxed max-w-2xl">
                  {t("consent.description")}
                </p>
              </div>
            </div>
          </div>

          {/* Expandable detail section */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-4"
              >
                <div className="space-y-3 pt-4 border-t border-white/10">
                  {/* Necessary — always on */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div>
                      <span className="text-white font-medium text-sm">{t("consent.necessary")}</span>
                      <p className="text-slate-500 text-xs mt-0.5">{t("consent.necessary_desc")}</p>
                    </div>
                    <input type="checkbox" checked disabled className="w-5 h-5 rounded accent-blue-600" />
                  </label>

                  {/* Analytics */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                    <div>
                      <span className="text-white font-medium text-sm">{t("consent.analytics")}</span>
                      <p className="text-slate-500 text-xs mt-0.5">{t("consent.analytics_desc")}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.analytics}
                      onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                      className="w-5 h-5 rounded accent-blue-600"
                    />
                  </label>

                  {/* Advertising */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                    <div>
                      <span className="text-white font-medium text-sm">{t("consent.advertising")}</span>
                      <p className="text-slate-500 text-xs mt-0.5">{t("consent.advertising_desc")}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.advertising}
                      onChange={(e) => setPrefs({ ...prefs, advertising: e.target.checked })}
                      className="w-5 h-5 rounded accent-blue-600"
                    />
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={acceptAll}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-600/20"
            >
              {t("consent.accept_all")}
            </button>
            <button
              onClick={rejectAll}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium text-sm border border-white/10 transition-all"
            >
              {t("consent.reject_all")}
            </button>
            {showDetails ? (
              <button
                onClick={saveCustom}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium text-sm border border-white/10 transition-all"
              >
                {t("consent.save_preferences")}
              </button>
            ) : (
              <button
                onClick={() => setShowDetails(true)}
                className="px-6 py-3 text-slate-400 hover:text-white text-sm font-medium transition-colors underline underline-offset-4"
              >
                {t("consent.customize")}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// --- Helper functions ---

function loadGA4() {
  if (typeof window === "undefined") return
  const GA_ID = process.env.NEXT_PUBLIC_GA4_ID
  if (!GA_ID || document.getElementById("ga4-script")) return

  const script = document.createElement("script")
  script.id = "ga4-script"
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  script.async = true
  document.head.appendChild(script)

  script.onload = () => {
    ;(window as any).dataLayer = (window as any).dataLayer || []
    function gtag(...args: any[]) { (window as any).dataLayer.push(args) }
    gtag("js", new Date())
    gtag("config", GA_ID)
  }
}

function loadAdSense() {
  if (typeof window === "undefined") return
  const AD_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  if (!AD_CLIENT || document.getElementById("adsense-script")) return

  const script = document.createElement("script")
  script.id = "adsense-script"
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`
  script.async = true
  script.crossOrigin = "anonymous"
  document.head.appendChild(script)
}

async function logConsent(type: string) {
  try {
    await fetch("/api/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    })
  } catch {
    // Silently fail - consent logging is best-effort
  }
}
