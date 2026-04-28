"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import fi from "@/translations/fi.json"
import en from "@/translations/en.json"
import sv from "@/translations/sv.json"

type Language = "fi" | "en" | "sv"
type Translations = typeof fi

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = { fi, en, sv }

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("fi")

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    if (savedLang && (savedLang === "fi" || savedLang === "en" || savedLang === "sv")) {
      setLanguageState(savedLang)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
    document.cookie = `language=${lang}; path=/; max-age=31536000`
  }

  const t = (path: string): any => {
    const keys = path.split(".")
    let current: any = translations[language]
    
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key]
      } else {
        return path // Fallback to path if not found
      }
    }
    
    return current
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useTranslation = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useTranslation must be used within a LanguageProvider")
  }
  return context
}
