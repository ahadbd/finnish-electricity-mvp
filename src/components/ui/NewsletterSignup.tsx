"use client"

import { useState } from "react"
import { useTranslation } from "@/providers/LanguageProvider"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, CheckCircle, AlertCircle } from "lucide-react"

export default function NewsletterSignup() {
  const { t } = useTranslation()
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus("loading")
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setStatus("success")
        setEmail("")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 p-8 md:p-12 text-white shadow-2xl"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
          <Mail className="w-7 h-7" />
        </div>

        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
          {t("newsletter.title")}
        </h2>
        <p className="text-blue-100 text-lg mb-8 font-medium">
          {t("newsletter.subtitle")}
        </p>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <CheckCircle className="w-6 h-6 text-green-300" />
              <span className="font-bold text-lg">{t("newsletter.success")}</span>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("newsletter.placeholder")}
                required
                className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 placeholder-white/60 text-white font-medium focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-8 py-4 bg-white text-blue-700 rounded-xl font-black hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 hover:scale-[1.02] active:scale-[0.98]"
              >
                {status === "loading" ? "..." : t("newsletter.button")}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {status === "error" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center gap-2 mt-4 text-red-200 font-medium"
          >
            <AlertCircle className="w-4 h-4" />
            {t("newsletter.error")}
          </motion.p>
        )}
      </div>
    </motion.section>
  )
}
