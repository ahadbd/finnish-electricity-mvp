"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon, Monitor } from "lucide-react"
import { useTranslation } from "@/providers/LanguageProvider"

export default function ThemeToggle() {
  const { t } = useTranslation()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const options = [
    { value: "light", icon: Sun, label: t("dark_mode.light") },
    { value: "dark", icon: Moon, label: t("dark_mode.dark") },
    { value: "system", icon: Monitor, label: t("dark_mode.system") },
  ]

  return (
    <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10">
      {options.map(({ value, icon: Icon }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          className={`p-2 rounded-lg transition-all ${
            theme === value
              ? "bg-primary text-white shadow-lg"
              : "text-muted-foreground hover:text-foreground"
          }`}
          aria-label={value}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  )
}
