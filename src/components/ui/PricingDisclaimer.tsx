"use client"

import { useTranslation } from "@/providers/LanguageProvider"

export default function PricingDisclaimer() {
  const { t } = useTranslation()

  return (
    <p className="text-xs text-gray-500 text-center py-4 bg-gray-50 border-t dark:bg-gray-900 dark:border-gray-800">
      {t("disclaimer")}
    </p>
  )
}
