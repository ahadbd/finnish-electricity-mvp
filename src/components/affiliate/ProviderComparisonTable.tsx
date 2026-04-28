"use client"

import { useState } from "react"
import { useTranslation } from "@/providers/LanguageProvider"
import { motion } from "framer-motion"
import { ArrowUpDown, Star, ExternalLink, Zap, Shield, Leaf } from "lucide-react"

interface ProviderPlan {
  id: string
  name: string
  type: "spot" | "fixed" | "hybrid"
  price: string
  monthlyFee: string
  contractLength: string
  rating: number
  badge?: string
  link: string
  features: string[]
}

const PROVIDERS: ProviderPlan[] = [
  {
    id: "fortum-spot",
    name: "Fortum",
    type: "spot",
    price: "spot + 0.39",
    monthlyFee: "3.99",
    contractLength: "-",
    rating: 4.5,
    badge: "popular",
    link: "/out/fortum",
    features: ["app", "green"],
  },
  {
    id: "helen-fixed",
    name: "Helen",
    type: "fixed",
    price: "7.89",
    monthlyFee: "3.50",
    contractLength: "12",
    rating: 4.3,
    badge: "eco",
    link: "/out/helen",
    features: ["green", "nuclear"],
  },
  {
    id: "vare-spot",
    name: "Väre",
    type: "spot",
    price: "spot + 0.29",
    monthlyFee: "2.99",
    contractLength: "-",
    rating: 4.6,
    badge: "cheap",
    link: "/out/vare",
    features: ["app", "smart"],
  },
  {
    id: "helen-spot",
    name: "Helen",
    type: "spot",
    price: "spot + 0.45",
    monthlyFee: "0.00",
    contractLength: "-",
    rating: 4.2,
    link: "/out/helen",
    features: ["green", "no-fee"],
  },
  {
    id: "fortum-fixed",
    name: "Fortum",
    type: "fixed",
    price: "8.49",
    monthlyFee: "3.99",
    contractLength: "24",
    rating: 4.1,
    link: "/out/fortum",
    features: ["app"],
  },
  {
    id: "vare-hybrid",
    name: "Väre",
    type: "hybrid",
    price: "5.90 + spot effect",
    monthlyFee: "2.99",
    contractLength: "12",
    rating: 4.4,
    badge: "popular",
    link: "/out/vare",
    features: ["app", "smart"],
  },
]

type SortKey = "name" | "price" | "monthlyFee" | "rating"

export default function ProviderComparisonTable() {
  const { t } = useTranslation()
  const [filterType, setFilterType] = useState<"all" | "spot" | "fixed" | "hybrid">("all")
  const [sortKey, setSortKey] = useState<SortKey>("rating")
  const [sortAsc, setSortAsc] = useState(false)

  const filtered = PROVIDERS.filter(p => filterType === "all" || p.type === filterType)

  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0
    if (sortKey === "rating") cmp = a.rating - b.rating
    else if (sortKey === "monthlyFee") cmp = parseFloat(a.monthlyFee) - parseFloat(b.monthlyFee)
    else if (sortKey === "name") cmp = a.name.localeCompare(b.name)
    else cmp = a.price.localeCompare(b.price)
    return sortAsc ? cmp : -cmp
  })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc)
    else { setSortKey(key); setSortAsc(false) }
  }

  const typeLabels = {
    all: t("provider_table.all"),
    spot: t("comparison.spot.title"),
    fixed: t("comparison.fixed.title"),
    hybrid: t("comparison.hybrid.title"),
  }

  const badgeStyles: Record<string, string> = {
    popular: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    eco: "bg-green-500/20 text-green-400 border-green-500/30",
    cheap: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  }

  const typeColors: Record<string, string> = {
    spot: "bg-emerald-500/20 text-emerald-400",
    fixed: "bg-violet-500/20 text-violet-400",
    hybrid: "bg-orange-500/20 text-orange-400",
  }

  return (
    <section className="py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-3 gradient-text">
          {t("provider_table.title")}
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t("provider_table.subtitle")}
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {(["all", "spot", "fixed", "hybrid"] as const).map(type => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              filterType === type
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "bg-white/5 text-muted-foreground hover:bg-white/10 border border-white/10"
            }`}
          >
            {typeLabels[type]}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="text-left p-4 font-bold">
                <button onClick={() => handleSort("name")} className="flex items-center gap-1 hover:text-primary transition-colors">
                  {t("provider_table.provider")} <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left p-4 font-bold hidden sm:table-cell">{t("provider_table.type")}</th>
              <th className="text-left p-4 font-bold">
                <button onClick={() => handleSort("price")} className="flex items-center gap-1 hover:text-primary transition-colors">
                  {t("provider_table.price")} <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left p-4 font-bold hidden md:table-cell">
                <button onClick={() => handleSort("monthlyFee")} className="flex items-center gap-1 hover:text-primary transition-colors">
                  {t("provider_table.monthly_fee")} <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left p-4 font-bold hidden lg:table-cell">{t("provider_table.contract")}</th>
              <th className="text-left p-4 font-bold hidden sm:table-cell">
                <button onClick={() => handleSort("rating")} className="flex items-center gap-1 hover:text-primary transition-colors">
                  {t("provider_table.rating")} <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-right p-4 font-bold"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((provider, i) => (
              <motion.tr
                key={provider.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors group"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center font-black text-sm text-blue-400 shrink-0">
                      {provider.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold flex items-center gap-2">
                        {provider.name}
                        {provider.badge && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeStyles[provider.badge] || ""}`}>
                            {t(`affiliates.badges.${provider.badge}`)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 sm:hidden">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeColors[provider.type]}`}>
                          {typeLabels[provider.type]}
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4 hidden sm:table-cell">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${typeColors[provider.type]}`}>
                    {typeLabels[provider.type]}
                  </span>
                </td>
                <td className="p-4">
                  <span className="font-bold text-base">{provider.price}</span>
                  <span className="text-muted-foreground text-xs ml-1">c/kWh</span>
                </td>
                <td className="p-4 hidden md:table-cell">
                  <span className="font-medium">{provider.monthlyFee} €/{t("provider_table.month")}</span>
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-muted-foreground">
                    {provider.contractLength === "-" ? t("provider_table.no_contract") : `${provider.contractLength} ${t("provider_table.months")}`}
                  </span>
                </td>
                <td className="p-4 hidden sm:table-cell">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-bold">{provider.rating}</span>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <a
                    href={provider.link}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-bold transition-all hover:scale-[1.03] active:scale-[0.97] shadow-lg shadow-primary/20"
                  >
                    {t("provider_table.compare")}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
        {t("provider_table.disclaimer")}
      </p>
    </section>
  )
}
