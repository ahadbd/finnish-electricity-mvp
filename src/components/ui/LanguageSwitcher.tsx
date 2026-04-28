"use client"

import { useTranslation } from "@/providers/LanguageProvider"
import { Button } from "@/components/ui/Button"

export function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation()

  return (
    <div className="flex items-center space-x-1 bg-white/5 p-1 rounded-xl border border-white/10">
      <button
        onClick={() => setLanguage("fi")}
        className={`px-2 py-1 text-xs font-bold rounded-lg transition-all ${
          language === "fi" ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
        }`}
      >
        FI
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`px-2 py-1 text-xs font-bold rounded-lg transition-all ${
          language === "en" ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("sv")}
        className={`px-2 py-1 text-xs font-bold rounded-lg transition-all ${
          language === "sv" ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
        }`}
      >
        SV
      </button>
    </div>
  )
}
