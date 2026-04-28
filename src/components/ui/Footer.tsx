"use client"

import Link from "next/link"
import { Zap } from "lucide-react"
import { useTranslation } from "@/providers/LanguageProvider"
import ThemeToggle from "@/components/ui/ThemeToggle"

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50 pt-16 mt-24 overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center space-x-3 mb-6 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-blue-500/20">
              <Zap className="text-white w-5 h-5" fill="currentColor" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Sähköhinta<span className="text-blue-600 dark:text-blue-400">.fi</span></span>
          </Link>
          <p className="text-slate-600 dark:text-slate-400 max-w-sm font-medium leading-relaxed mb-6">
            {t("footer.description")}
          </p>
          <div className="md:hidden">
            <ThemeToggle />
          </div>
        </div>
        <div>
          <h4 className="font-black mb-6 text-sm uppercase tracking-widest text-slate-900 dark:text-white">{t("footer.services")}</h4>
          <ul className="space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400">
            <li><Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t("nav.home")}</Link></li>
            <li><Link href="/blog" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t("nav.blog")}</Link></li>
            <li><Link href="/sahko/helsinki" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Helsinki</Link></li>
            <li><Link href="/sahko/tampere" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Tampere</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black mb-6 text-sm uppercase tracking-widest text-slate-900 dark:text-white">{t("footer.contact")}</h4>
          <ul className="space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400">
            <li><a href="mailto:info@sahkohinta.fi" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">info@sahkohinta.fi</a></li>
            <li><Link href="/tietosuoja" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t("legal.privacy")}</Link></li>
            <li><Link href="/kayttoehdot" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t("legal.terms")}</Link></li>
          </ul>
        </div>
      </div>

      {/* Disclaimer — now inside the footer */}
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-slate-200 dark:border-white/5">
        <p className="text-xs text-slate-500 text-center leading-relaxed">
          {t("disclaimer")}
        </p>
      </div>

      <div className="container mx-auto px-4 mt-4 pb-8 text-center text-sm font-medium text-slate-500 dark:text-slate-500">
        &copy; {new Date().getFullYear()} Sähköhinta.fi. {t("footer.rights")}
      </div>
    </footer>
  )
}
