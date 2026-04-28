"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Zap, Crown, Bell, BarChart3, Mail, Shield, ArrowRight } from "lucide-react"
import { useTranslation } from "@/providers/LanguageProvider"

const plans = [
  {
    id: "free",
    icon: Zap,
    features: [
      "premium.features.today_prices",
      "premium.features.basic_chart",
      "premium.features.one_alert",
      "premium.features.weekly_digest",
      "premium.features.ads",
    ],
  },
  {
    id: "premium",
    icon: Crown,
    features: [
      "premium.features.all_free",
      "premium.features.history_30",
      "premium.features.unlimited_alerts",
      "premium.features.daily_digest",
      "premium.features.no_ads",
      "premium.features.priority_support",
    ],
  },
]

export default function PricingPage() {
  const { t } = useTranslation()
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly")
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: billingCycle }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error("Checkout error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
            <Crown className="w-4 h-4" />
            {t("premium.badge")}
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            {t("premium.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            {t("premium.subtitle")}
          </p>
        </motion.div>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              billingCycle === "monthly"
                ? "bg-foreground text-background shadow-lg"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {t("premium.monthly")}
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all relative ${
              billingCycle === "yearly"
                ? "bg-foreground text-background shadow-lg"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {t("premium.yearly")}
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
              -35%
            </span>
          </button>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 border transition-all ${
                plan.id === "premium"
                  ? "bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-blue-500/30 shadow-2xl shadow-blue-500/20 scale-[1.02]"
                  : "bg-card border-border"
              }`}
            >
              {plan.id === "premium" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-black px-4 py-1 rounded-full">
                  {t("premium.popular")}
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  plan.id === "premium" ? "bg-white/20" : "bg-primary/10"
                }`}>
                  <plan.icon className={`w-6 h-6 ${plan.id === "premium" ? "text-white" : "text-primary"}`} />
                </div>
                <div>
                  <h3 className="text-xl font-black">{t(`premium.plan_${plan.id}`)}</h3>
                </div>
              </div>

              <div className="mb-6">
                {plan.id === "free" ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">€0</span>
                    <span className="text-muted-foreground text-sm">/{t("premium.forever")}</span>
                  </div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">
                      €{billingCycle === "monthly" ? "4.99" : "3.25"}
                    </span>
                    <span className="text-white/60 text-sm">/{t("premium.per_month")}</span>
                    {billingCycle === "yearly" && (
                      <span className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded-full">
                        €39/{t("premium.year")}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className={`w-4 h-4 shrink-0 ${
                      plan.id === "premium" ? "text-green-300" : "text-green-500"
                    }`} />
                    <span className={plan.id === "premium" ? "text-white/90" : ""}>
                      {t(feature)}
                    </span>
                  </li>
                ))}
              </ul>

              {plan.id === "premium" ? (
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full py-4 bg-white text-blue-700 font-bold rounded-2xl hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-blue-700/30 border-t-blue-700 rounded-full animate-spin" />
                  ) : (
                    <>
                      {t("premium.subscribe")} <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              ) : (
                <div className="w-full py-4 bg-muted text-center font-bold rounded-2xl text-muted-foreground">
                  {t("premium.current_plan")}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { icon: Bell, title: "premium.highlight_alerts", desc: "premium.highlight_alerts_desc" },
            { icon: BarChart3, title: "premium.highlight_history", desc: "premium.highlight_history_desc" },
            { icon: Mail, title: "premium.highlight_digest", desc: "premium.highlight_digest_desc" },
          ].map((item) => (
            <div key={item.title} className="text-center p-6 rounded-2xl bg-card border border-border">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold mb-2">{t(item.title)}</h4>
              <p className="text-sm text-muted-foreground">{t(item.desc)}</p>
            </div>
          ))}
        </motion.div>

        {/* Trust badges */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> {t("premium.secure")}</span>
            <span>•</span>
            <span>{t("premium.cancel_anytime")}</span>
            <span>•</span>
            <span>{t("premium.guarantee")}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
