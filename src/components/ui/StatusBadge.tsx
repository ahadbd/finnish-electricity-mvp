"use client"

import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"

export default function StatusBadge({ current }: { current: { hour: number; displayTime: string; priceWithVat: number; status: string } }) {
  const { t } = useTranslation()

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Halpa":
        return {
          bg: "bg-green-50/80 dark:bg-green-950/20 backdrop-blur-xl",
          border: "border-green-200/50 dark:border-green-500/20",
          text: "text-green-700 dark:text-green-400",
          dot: "bg-green-500",
          glow: "shadow-[0_0_30px_-5px_rgba(34,197,94,0.3)]",
          label: t("hero.status.cheap")
        }
      case "Kohtalainen":
        return {
          bg: "bg-orange-50/80 dark:bg-orange-950/20 backdrop-blur-xl",
          border: "border-orange-200/50 dark:border-orange-500/20",
          text: "text-orange-700 dark:text-orange-400",
          dot: "bg-orange-500",
          glow: "shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)]",
          label: t("hero.status.moderate")
        }
      default:
        return {
          bg: "bg-red-50/80 dark:bg-red-950/20 backdrop-blur-xl",
          border: "border-red-200/50 dark:border-red-500/20",
          text: "text-red-700 dark:text-red-400",
          dot: "bg-red-500",
          glow: "shadow-[0_0_30px_-5px_rgba(239,68,68,0.3)]",
          label: t("hero.status.expensive")
        }
    }
  }

  const config = getStatusConfig(current.status)
      
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className={`relative overflow-hidden ${config.bg} p-8 rounded-3xl border ${config.border} ${config.glow} transition-all duration-300`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`w-2.5 h-2.5 rounded-full ${config.dot} shadow-[0_0_10px_currentColor] animate-pulse-slow`}></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {t("hero.current_price")}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className={`text-6xl md:text-7xl font-black tracking-tighter ${config.text} drop-shadow-sm`}>
              {current.priceWithVat.toFixed(2)}
            </p>
            <span className="text-xl text-slate-500 dark:text-slate-400 font-bold">c/kWh</span>
          </div>
        </div>
        <div className={`px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider bg-white/50 dark:bg-black/20 ${config.text} border ${config.border} shadow-sm backdrop-blur-md`}>
          {config.label}
        </div>
      </div>
      
      <div className="relative z-10 mt-8 flex items-center justify-between border-t border-black/5 dark:border-white/5 pt-6">
        <div className="text-sm text-slate-500 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          {t("hero.status.updated_at")} <span className="font-bold text-slate-900 dark:text-slate-100">{current.displayTime}</span>
        </div>
      </div>

      {/* Ambient glow effects */}
      <div className={`absolute -right-10 -top-10 w-40 h-40 ${config.dot} opacity-10 dark:opacity-20 rounded-full blur-3xl pointer-events-none`}></div>
      <div className={`absolute -left-10 -bottom-10 w-40 h-40 ${config.dot} opacity-10 dark:opacity-20 rounded-full blur-3xl pointer-events-none`}></div>
    </motion.div>
  )
}
