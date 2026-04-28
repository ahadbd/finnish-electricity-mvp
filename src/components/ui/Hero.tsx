"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useTranslation } from "@/providers/LanguageProvider"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MapPin, ArrowRight, TrendingUp } from "lucide-react"
import { FINNISH_CITIES, TOP_CITIES } from "@/lib/cities"

export function Hero() {
  const { t } = useTranslation()
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const filtered = query.length > 0
    ? FINNISH_CITIES.filter(city =>
        city.name.toLowerCase().includes(query.toLowerCase()) ||
        city.slug.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  const popular = TOP_CITIES.slice(0, 6)
  const displayList = query.length > 0 ? filtered : popular

  const navigateToCity = (slug: string) => {
    setQuery("")
    setIsFocused(false)
    inputRef.current?.blur()
    router.push(`/sahko/${slug}`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex(prev => Math.min(prev + 1, displayList.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex(prev => Math.max(prev - 1, -1))
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault()
      navigateToCity(displayList[selectedIndex].slug)
    } else if (e.key === "Escape") {
      setIsFocused(false)
      inputRef.current?.blur()
    }
  }

  useEffect(() => { setSelectedIndex(-1) }, [query])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsFocused(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <section className="relative py-16 md:py-24 overflow-hidden rounded-[2.5rem] bg-[#020617] text-white shadow-2xl mx-2 md:mx-4 my-6 border border-white/10">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-indigo-900/80 to-slate-900 opacity-90 backdrop-blur-3xl"></div>
      
      {/* Animated glow elements */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30 pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none" 
      />

      <div className="relative z-10 px-8 md:px-12 flex flex-col items-center text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-sm font-medium text-blue-200">{t("hero.live_badge")}</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1]"
        >
          {t("hero.title").split("|")[0]} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
            {t("hero.title").split("|")[1] || ""}
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-blue-100/80 max-w-2xl mb-10 font-medium"
        >
          {t("hero.subtitle")}
        </motion.p>

        {/* City Search */}
        <motion.div 
          ref={wrapperRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-lg relative"
        >
          <div className={`relative flex items-center transition-all duration-300 rounded-2xl border backdrop-blur-xl ${
            isFocused
              ? "bg-white/15 border-white/30 shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)]"
              : "bg-white/10 border-white/15 shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)]"
          }`}>
            <Search className="w-5 h-5 text-blue-300/70 ml-5 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onKeyDown={handleKeyDown}
              placeholder={t("city_search.placeholder")}
              className="w-full px-4 py-4 bg-transparent text-base font-medium outline-none text-white placeholder:text-blue-200/50"
              autoComplete="off"
              aria-label={t("city_search.title")}
              role="combobox"
              aria-expanded={isFocused}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="mr-4 text-white/40 hover:text-white transition-colors text-sm font-medium"
              >
                ✕
              </button>
            )}
          </div>

          {/* Dropdown */}
          <AnimatePresence>
            {isFocused && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 right-0 mt-2 z-50 bg-slate-900/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden"
                role="listbox"
              >
                {query.length === 0 && (
                  <div className="px-4 pt-3 pb-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-blue-300/50 flex items-center gap-1.5">
                      <TrendingUp className="w-3 h-3" />
                      {t("city_search.popular")}
                    </span>
                  </div>
                )}

                {displayList.length > 0 ? (
                  <div className="py-1.5">
                    {displayList.map((city, index) => (
                      <button
                        key={city.slug}
                        onClick={() => navigateToCity(city.slug)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
                          selectedIndex === index
                            ? "bg-blue-600/20"
                            : "hover:bg-white/5"
                        }`}
                        role="option"
                        aria-selected={selectedIndex === index}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            selectedIndex === index
                              ? "bg-blue-500/30 text-blue-300"
                              : "bg-white/10 text-blue-200/50"
                          }`}>
                            <MapPin className="w-4 h-4" />
                          </div>
                          <div>
                            <span className={`font-bold text-sm ${
                              selectedIndex === index ? "text-blue-300" : "text-white"
                            }`}>
                              {city.name}
                            </span>
                            <span className="text-xs text-white/30 ml-2">
                              {city.population.toLocaleString("fi-FI")} {t("city_search.residents")}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className={`w-4 h-4 transition-all ${
                          selectedIndex === index
                            ? "text-blue-300 translate-x-0 opacity-100"
                            : "text-white/20 -translate-x-2 opacity-0"
                        }`} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center">
                    <p className="text-sm text-white/40">{t("city_search.no_results")}</p>
                  </div>
                )}

                <div className="px-4 py-2 border-t border-white/5 bg-white/[0.02]">
                  <p className="text-[11px] text-white/25 text-center">
                    {FINNISH_CITIES.length} {t("nav.cities_total")} · ↑↓ {t("city_search.navigate")} · ↵ {t("city_search.select")}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Quick city chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mt-5"
        >
          {TOP_CITIES.slice(0, 5).map(city => (
            <a
              key={city.slug}
              href={`/sahko/${city.slug}`}
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-blue-200/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
            >
              {city.name}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
