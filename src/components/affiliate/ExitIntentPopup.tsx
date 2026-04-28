"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Zap, ExternalLink } from "lucide-react"
import { useTranslation } from "@/providers/LanguageProvider"

const POPUP_KEY = "exit_popup_shown"
const COOLDOWN_HOURS = 24

export default function ExitIntentPopup() {
  const { t } = useTranslation()
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Check cooldown
    const lastShown = localStorage.getItem(POPUP_KEY)
    if (lastShown) {
      const diff = Date.now() - parseInt(lastShown)
      if (diff < COOLDOWN_HOURS * 60 * 60 * 1000) return
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && !show) {
        setShow(true)
        localStorage.setItem(POPUP_KEY, Date.now().toString())
      }
    }

    // Only on desktop — mobile doesn't have mouse leave
    if (window.matchMedia("(pointer: fine)").matches) {
      document.addEventListener("mouseleave", handleMouseLeave)
      return () => document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [show])

  const providers = [
    { name: "Fortum", price: "spot + 0.39", badge: t("affiliates.badges.popular"), link: "/out/fortum" },
    { name: "Helen", price: "7.89 c/kWh", badge: t("affiliates.badges.eco"), link: "/out/helen" },
    { name: "Väre", price: "spot + 0.29", badge: t("affiliates.badges.cheap"), link: "/out/vare" },
  ]

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShow(false)}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-md bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-8 overflow-hidden">
              {/* Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

              {/* Close */}
              <button
                onClick={() => setShow(false)}
                className="absolute top-4 right-4 p-2 rounded-xl hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-7 h-7 text-primary" fill="currentColor" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2">
                  {t("exit_popup.title")}
                </h3>
                <p className="text-slate-400 text-sm">
                  {t("exit_popup.subtitle")}
                </p>
              </div>

              {/* Provider cards */}
              <div className="space-y-3 mb-6">
                {providers.map(p => (
                  <a
                    key={p.name}
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center font-black text-blue-400">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-bold text-white text-sm">{p.name}</span>
                        <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/20">
                          {p.badge}
                        </span>
                        <div className="text-xs text-slate-400 mt-0.5">{p.price}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>

              <button
                onClick={() => setShow(false)}
                className="w-full text-center text-xs text-slate-500 hover:text-slate-300 transition-colors py-2"
              >
                {t("exit_popup.dismiss")}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
