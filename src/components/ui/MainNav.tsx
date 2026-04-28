"use client"

import { useState } from "react"
import Link from "next/link"
import { useTranslation } from "@/providers/LanguageProvider"
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, MapPin, ChevronDown, Crown } from "lucide-react"
import { TOP_CITIES, FINNISH_CITIES } from "@/lib/cities"

export function MainNav() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [citiesOpen, setCitiesOpen] = useState(false)

  return (
    <>
      <div className="flex items-center space-x-4 md:space-x-8">
        <div className="hidden md:flex items-center space-x-8 mr-4">
          <Link href="/blog" className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
            {t("nav.blog")}
          </Link>

          {/* Cities dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
              <MapPin className="w-3.5 h-3.5" />
              {t("nav.cities") || "Kaupungit"}
              <ChevronDown className="w-3 h-3" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/30 p-4 min-w-[280px]">
                <div className="grid grid-cols-2 gap-1">
                  {TOP_CITIES.map(city => (
                    <Link
                      key={city.slug}
                      href={`/sahko/${city.slug}`}
                      className="text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
                <div className="border-t border-white/10 mt-3 pt-3">
                  <p className="text-xs text-slate-500 text-center">
                    {FINNISH_CITIES.length} {t("nav.cities_total") || "kaupunkia saatavilla"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Link href="/premium" className="flex items-center gap-1.5 text-sm font-bold px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full hover:from-amber-600 hover:to-orange-600 transition-all text-white shadow-sm hover:shadow-lg hover:shadow-amber-500/20">
            <Crown className="w-3.5 h-3.5" />
            Premium
          </Link>

          <Link href="/admin/login" className="text-sm font-bold px-5 py-2.5 bg-slate-100 dark:bg-white/5 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10 transition-all text-slate-900 dark:text-white shadow-sm hover:shadow-md">
            {t("common.admin")}
          </Link>
        </div>
        <LanguageSwitcher />
        
        {/* Mobile hamburger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          aria-label={t("nav.menu")}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col space-y-1">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-bold py-3 px-4 rounded-xl hover:bg-white/5 transition-colors">
                {t("nav.home")}
              </Link>
              <Link href="/blog" onClick={() => setIsOpen(false)} className="text-lg font-bold py-3 px-4 rounded-xl hover:bg-white/5 transition-colors">
                {t("nav.blog")}
              </Link>

              {/* Mobile cities section */}
              <button
                onClick={() => setCitiesOpen(!citiesOpen)}
                className="flex items-center justify-between text-lg font-bold py-3 px-4 rounded-xl hover:bg-white/5 transition-colors text-left"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {t("nav.cities") || "Kaupungit"}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${citiesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {citiesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-2 gap-1 px-4 py-2">
                      {TOP_CITIES.map(city => (
                        <Link
                          key={city.slug}
                          href={`/sahko/${city.slug}`}
                          onClick={() => { setIsOpen(false); setCitiesOpen(false) }}
                          className="text-sm font-medium py-2 px-3 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                        >
                          {city.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Link href="/premium" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 text-lg font-bold py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 transition-all mt-2">
                <Crown className="w-5 h-5" />
                Premium
              </Link>
              <Link href="/admin/login" onClick={() => setIsOpen(false)} className="text-lg font-bold py-3 px-4 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-center mt-2">
                {t("common.admin")}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
