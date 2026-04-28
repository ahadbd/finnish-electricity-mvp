"use client"

import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"

interface Provider {
  id: string
  name: string
  link: string
  badge: string
}

export default function AffiliateClient({ providers }: { providers: Provider[] }) {
  const { t } = useTranslation()

  // Translate badges if they match known ones
  const getBadge = (badge: string) => {
    switch (badge.toLowerCase()) {
      case "suosittu": return t("affiliates.badges.popular")
      case "ekologinen": return t("affiliates.badges.eco")
      case "edullinen": return t("affiliates.badges.cheap")
      default: return badge
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card p-6 md:p-8 rounded-[2rem] border border-white/40 dark:border-white/10 space-y-6"
    >
      <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-xl shadow-sm">💡</div> 
        {t("affiliates.title")}
      </h3>
      {providers.length === 0 ? (
        <p className="text-sm text-slate-500 italic p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl text-center">{t("affiliates.empty")}</p>
      ) : (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
          {providers.map(p => (
            <motion.a 
              variants={item}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              key={p.id} 
              href={`/out/${p.name.toLowerCase()}`} 
              target="_blank" 
              rel="noopener" 
              className="group block p-5 bg-white dark:bg-slate-900/80 rounded-2xl hover:border-indigo-400 dark:hover:border-indigo-500 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-black text-lg text-slate-900 dark:text-white tracking-tight">{p.name}</span>
                <span className="text-[10px] bg-gradient-to-r from-indigo-100 to-blue-100 dark:from-indigo-900/50 dark:to-blue-900/50 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-black uppercase tracking-wider border border-indigo-200 dark:border-indigo-800">
                  {getBadge(p.badge)}
                </span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-center text-sm py-3 rounded-xl font-bold group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-300">
                {t("affiliates.button_text")}
              </div>
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}
