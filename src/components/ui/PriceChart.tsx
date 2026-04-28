"use client"

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { motion } from "framer-motion"

interface ChartData {
  hour: number;
  priceWithVat: number;
  status: string;
}

import { useTranslation } from "@/providers/LanguageProvider"

export default function PriceChart({ data }: { data: ChartData[] }) {
  const { t } = useTranslation()

  const getFill = (status: string) => {
    switch (status) {
      case "Halpa": return "#10b981" // emerald-500
      case "Kohtalainen": return "#f59e0b" // amber-500
      case "Kallis": return "#ef4444" // red-500
      default: return "#94a3b8"
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6 md:p-8 rounded-[2rem] border border-white/40 dark:border-white/10"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
          <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></span>
          {t("home.chart_title")}
        </h2>
        <div className="hidden md:block px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
          {t("home.chart_subtitle")}
        </div>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="hour" 
              tick={{ fontSize: 13, fontWeight: 500 }} 
              tickFormatter={(value) => `${value}:00`}
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis 
              tick={{ fontSize: 13, fontWeight: 500 }} 
              domain={[0, 'auto']} 
              stroke="#94a3b8" 
              tickLine={false}
              axisLine={false}
              dx={-10}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
              formatter={(v: any) => [`${Number(v).toFixed(2)} c/kWh`, t("home.chart_tooltip_price")]} 
              contentStyle={{ 
                borderRadius: '16px', 
                border: '1px solid rgba(255,255,255,0.2)', 
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(12px)',
                fontWeight: 'bold',
                color: '#0f172a'
              }}
              labelStyle={{ color: '#64748b', fontWeight: 600, marginBottom: '4px' }}
            />
            <Bar dataKey="priceWithVat" radius={[6, 6, 0, 0]} maxBarSize={50}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getFill(entry.status)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
