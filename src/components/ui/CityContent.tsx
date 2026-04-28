"use client"

import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"

export default function CityContent({ city }: { city: string }) {
  const { t } = useTranslation()

  const replace = (key: string) => {
    const text = t(key) as string
    return typeof text === "string" ? text.replace(/\{city\}/g, city) : text
  }

  return (
    <>
      {/* Hero header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#003580] via-blue-600 to-indigo-600 px-6 md:px-12 py-12 md:py-16 text-white text-center shadow-2xl mx-2 md:mx-4 my-6 border border-white/10"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">{replace("city.title")}</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto font-medium leading-relaxed">
            {replace("city.subtitle")}
          </p>
        </div>
      </motion.header>

      {/* Tips card — rendered below the chart grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card p-6 rounded-[2rem] border border-white/40 dark:border-white/10 mt-6"
      >
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 mb-6">
          <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
            <strong>{replace("city.tip_title")}</strong> {replace("city.tip_text")}
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <h3 className="text-xl font-bold">{replace("city.why_title")}</h3>
          <p className="text-muted-foreground">{replace("city.why_text")}</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><strong>🏠</strong> {replace("city.tip_heating")}</li>
            <li><strong>🔌</strong> {replace("city.tip_ev")}</li>
            <li><strong>⚡</strong> {replace("city.tip_peak")}</li>
          </ul>
        </div>
      </motion.div>
    </>
  )
}
