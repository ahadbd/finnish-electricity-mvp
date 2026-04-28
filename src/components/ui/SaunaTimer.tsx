"use client"

import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"

export default function SaunaTimer({ window }: { window: { startHour: number; endHour: number; avgPrice: number } }) {
  const { t } = useTranslation()

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] to-[#1e1b4b] text-white p-6 md:p-8 rounded-[2rem] shadow-xl border border-indigo-500/20"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none"></div>
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-5 flex items-center gap-3 tracking-tight">
          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-xl shadow-inner border border-orange-500/30">🔥</div> 
          {t("sauna.title")}
        </h3>
        
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-lg">
          <p className="text-xs text-indigo-300 uppercase tracking-widest font-black mb-1">{t("sauna.best_time")}</p>
          <p className="text-4xl font-black mt-1 text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-100 drop-shadow-sm">
            {window.startHour.toString().padStart(2, '0')}:00 - {window.endHour.toString().padStart(2, '0')}:00
          </p>
          
          <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
            <span className="text-sm text-slate-300 font-medium">{t("sauna.avg_price")}</span>
            <span className="font-black text-lg bg-indigo-500/30 px-3 py-1 rounded-lg border border-indigo-400/30">
              {window.avgPrice.toFixed(2)} c/kWh
            </span>
          </div>
        </div>
        
        <p className="text-xs mt-5 text-indigo-200/60 italic font-medium">*{t("sauna.description")}</p>
      </div>
    </motion.div>
  )
}
