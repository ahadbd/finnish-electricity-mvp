"use client"

import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"
import { Check } from "lucide-react"

export default function PlanComparison() {
  const { t } = useTranslation()

  const plans = [
    {
      id: "spot",
      key: "spot",
      icon: "📈",
      color: "from-blue-500/20 to-cyan-500/20 text-blue-500",
      border: "border-blue-500/30",
    },
    {
      id: "hybrid",
      key: "hybrid",
      icon: "⚖️",
      color: "from-indigo-500/20 to-purple-500/20 text-indigo-500",
      border: "border-indigo-500/30",
    },
    {
      id: "fixed",
      key: "fixed",
      icon: "🔒",
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-500",
      border: "border-emerald-500/30",
    }
  ]

  return (
    <section className="py-12 w-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-3 gradient-text">
          {t("comparison.title")}
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t("comparison.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan, i) => {
          // Explicit casting to safely retrieve features array
          const features = (t(`comparison.${plan.key}.features`) || []) as string[]
          
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`glass-card p-6 flex flex-col h-full border ${plan.border} hover:shadow-lg transition-shadow bg-gradient-to-br ${plan.color.split(' ')[0]} ${plan.color.split(' ')[1]}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{plan.icon}</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-1">{t(`comparison.${plan.key}.title`)}</h3>
              <div className="text-lg font-medium text-muted-foreground mb-6">
                {t(`comparison.${plan.key}.price`)}
              </div>
              
              <ul className="space-y-3 mb-8 flex-1">
                {Array.isArray(features) && features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className={`w-5 h-5 shrink-0 ${plan.color.split(' ').pop()}`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full py-3 px-4 rounded-xl font-medium bg-background/50 hover:bg-background/80 border border-border transition-colors">
                {t("comparison.select")}
              </button>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
