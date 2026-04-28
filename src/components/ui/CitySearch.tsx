"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MapPin, TrendingUp, ArrowRight } from "lucide-react"
import { FINNISH_CITIES } from "@/lib/cities"
import { useTranslation } from "@/providers/LanguageProvider"

export default function CitySearch() {
  const { t } = useTranslation()
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const filtered = query.length > 0
    ? FINNISH_CITIES.filter(city =>
        city.name.toLowerCase().includes(query.toLowerCase()) ||
        city.slug.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : []

  // Popular cities shown when focused with no query
  const popular = FINNISH_CITIES.slice(0, 6)
  const showResults = isFocused && (query.length > 0 || true)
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

  // Reset selection when query changes
  useEffect(() => { setSelectedIndex(-1) }, [query])

  // Close on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setIsFocused(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <section className="py-10">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-black mb-3 gradient-text">
          {t("city_search.title")}
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm">
          {t("city_search.subtitle")}
        </p>
      </div>

      <div className="relative max-w-xl mx-auto">
        {/* Search input */}
        <div className={`relative flex items-center transition-all duration-300 ${
          isFocused
            ? "ring-2 ring-primary/50 shadow-xl shadow-primary/10"
            : "shadow-lg shadow-black/5"
        } rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10`}>
          <Search className="w-5 h-5 text-slate-400 ml-5 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder={t("city_search.placeholder")}
            className="w-full px-4 py-4 bg-transparent text-base font-medium outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
            autoComplete="off"
            aria-label={t("city_search.title")}
            role="combobox"
            aria-expanded={isFocused}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="mr-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors text-sm font-medium"
            >
              ✕
            </button>
          )}
        </div>

        {/* Results dropdown */}
        <AnimatePresence>
          {isFocused && (
            <motion.div
              ref={listRef}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 right-0 mt-2 z-50 bg-white dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/40 overflow-hidden"
              role="listbox"
            >
              {query.length === 0 && (
                <div className="px-4 pt-3 pb-1">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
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
                      className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors group ${
                        selectedIndex === index
                          ? "bg-primary/10 dark:bg-primary/20"
                          : "hover:bg-slate-50 dark:hover:bg-white/5"
                      }`}
                      role="option"
                      aria-selected={selectedIndex === index}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          selectedIndex === index
                            ? "bg-primary/20 text-primary"
                            : "bg-slate-100 dark:bg-white/10 text-slate-400"
                        }`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <span className={`font-bold text-sm ${
                            selectedIndex === index ? "text-primary" : "text-slate-900 dark:text-white"
                          }`}>
                            {city.name}
                          </span>
                          <span className="text-xs text-slate-400 dark:text-slate-500 ml-2">
                            {city.population.toLocaleString("fi-FI")} {t("city_search.residents")}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className={`w-4 h-4 transition-all ${
                        selectedIndex === index
                          ? "text-primary translate-x-0 opacity-100"
                          : "text-slate-300 -translate-x-2 opacity-0"
                      }`} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-6 text-center">
                  <p className="text-sm text-slate-400">{t("city_search.no_results")}</p>
                </div>
              )}

              <div className="px-4 py-2.5 border-t border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
                <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center">
                  {FINNISH_CITIES.length} {t("nav.cities_total")} · ↑↓ {t("city_search.navigate")} · ↵ {t("city_search.select")}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
