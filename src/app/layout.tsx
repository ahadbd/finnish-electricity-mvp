import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import { ThemeProvider } from "@/providers/ThemeProvider"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

const outfit = Outfit({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "Sähkön hinta nyt | Pörssisähkö Suomi",
  description: "Reaaliaikainen sähkönhintaseuranta, pörssisähkövertailu ja säästöoptimoija.",
  openGraph: { locale: "fi_FI", type: "website" }
}

import { Providers } from "@/providers/Providers"
import { Toaster } from "sonner"
import { Zap } from "lucide-react"
import Link from "next/link"

import { MainNav } from "@/components/ui/MainNav"
import Footer from "@/components/ui/Footer"
import BackToTop from "@/components/ui/BackToTop"
import ThemeToggle from "@/components/ui/ThemeToggle"
import CookieConsent from "@/components/gdpr/CookieConsent"
import ExitIntentPopup from "@/components/affiliate/ExitIntentPopup"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fi" suppressHydrationWarning>
      <body className={`${outfit.className} min-h-screen bg-background text-foreground antialiased selection:bg-primary/30`}>
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
              <nav className="container mx-auto flex h-20 items-center justify-between px-4">
                <Link href="/" className="flex items-center space-x-2 group">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform">
                    <Zap className="text-white w-6 h-6" fill="currentColor" />
                  </div>
                  <span className="text-xl font-bold tracking-tight">Sähköhinta<span className="text-primary">.fi</span></span>
                </Link>
                
                <div className="flex items-center gap-3">
                  <div className="hidden md:block">
                    <ThemeToggle />
                  </div>
                  <MainNav />
                </div>
              </nav>
            </header>

            <main className="flex-1">
              {children}
            </main>

            <Footer />
          </div>
          <BackToTop />
          <CookieConsent />
          <ExitIntentPopup />
          <Analytics />
          <SpeedInsights />
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  )
}
