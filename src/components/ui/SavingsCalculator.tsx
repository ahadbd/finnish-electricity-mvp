"use client"

import { useState } from "react"
import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"

export default function SavingsCalculator({ spotAvg }: { spotAvg: number }) {
  const [kwh, setKwh] = useState(5000)
  const { t } = useTranslation()
  const FIXED_PRICE = 8.5 // Realistic Finnish fixed price in c/kWh
  // Assume a long-term spot price average of 6.5 c/kWh if today's spotAvg is highly volatile, 
  // or just use today's average bounded to a realistic range to avoid crazy numbers.
  const effectiveSpotPrice = Math.max(0, spotAvg)
  const savings = Math.max(0, (kwh * FIXED_PRICE / 100) - (kwh * effectiveSpotPrice / 100))
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-6 md:p-8 rounded-[2rem] border border-white/40 dark:border-white/10"
    >
      <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-xl shadow-sm">💰</div> 
        {t("calculator.title")}
      </h3>
      <div className="space-y-6">
        <div>
          <label className="flex justify-between items-end mb-4">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t("calculator.annual_consumption")}</span>
            <span className="text-2xl font-black text-slate-900 dark:text-slate-100">{kwh.toLocaleString('fi-FI')} <span className="text-base text-slate-400 font-bold">kWh</span></span>
          </label>
          <div className="relative pt-1">
            <input 
              type="range" 
              min="1000" 
              max="20000" 
              step="500" 
              value={kwh} 
              onChange={e => setKwh(Number(e.target.value))} 
              className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500"
            />
          </div>
        </div>
        
        <motion.div 
          initial={{ scale: 0.95, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/40 dark:to-emerald-950/20 p-6 rounded-2xl border border-green-100 dark:border-green-900/30 shadow-inner"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 text-5xl">💶</div>
          <p className="text-sm font-bold uppercase tracking-wider text-green-800/70 dark:text-green-400/70 mb-2">{t("calculator.estimated_savings")}</p>
          <p className="text-5xl font-black text-green-600 dark:text-green-400 drop-shadow-sm">
            {savings.toFixed(0)} <span className="text-2xl opacity-70">€/v</span>
          </p>
          <p className="text-xs text-green-700/60 dark:text-green-400/60 mt-3 font-medium">
            {t("calculator.fixed_price_disclaimer").replace("{price}", FIXED_PRICE.toString())}
          </p>
        </motion.div>
        
        <motion.a 
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          href="/out/fortum" 
          className="block text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold shadow-[0_10px_20px_-10px_rgba(79,70,229,0.5)] transition-all"
        >
          {t("calculator.switch_button")}
        </motion.a>
      </div>
    </motion.div>
  )
}
