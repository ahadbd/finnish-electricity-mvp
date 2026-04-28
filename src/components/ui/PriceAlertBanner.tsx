"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, BellOff, Settings } from "lucide-react"
import { useTranslation } from "@/providers/LanguageProvider"

export default function PriceAlertBanner() {
  const { t } = useTranslation()
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof window !== "undefined" && "Notification" in window ? Notification.permission : "default"
  )

  const subscribe = async () => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      alert(t("alerts.not_supported"))
      return
    }

    setLoading(true)
    try {
      const perm = await Notification.requestPermission()
      setPermission(perm)

      if (perm !== "granted") {
        setLoading(false)
        return
      }

      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      })

      const res = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          endpoint: subscription.endpoint,
          keys: {
            p256dh: btoa(String.fromCharCode(...new Uint8Array(subscription.getKey("p256dh")!))),
            auth: btoa(String.fromCharCode(...new Uint8Array(subscription.getKey("auth")!))),
          },
        }),
      })

      if (res.ok) {
        setIsSubscribed(true)
      }
    } catch (error) {
      console.error("Push subscription failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const unsubscribe = async () => {
    setLoading(true)
    try {
      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.getSubscription()
      if (subscription) {
        await fetch("/api/push/subscribe", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        })
        await subscription.unsubscribe()
      }
      setIsSubscribed(false)
    } catch (error) {
      console.error("Unsubscribe failed:", error)
    } finally {
      setLoading(false)
    }
  }

  if (permission === "denied") return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-card p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
          <Bell className="w-5 h-5 text-amber-500" />
        </div>
        <div>
          <h3 className="font-bold text-sm">{t("alerts.title")}</h3>
          <p className="text-xs text-muted-foreground">{t("alerts.subtitle")}</p>
        </div>
      </div>

      {isSubscribed ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-xl">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-600 dark:text-green-400">
              {t("alerts.active")}
            </span>
          </div>
          <button
            onClick={unsubscribe}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-muted-foreground hover:text-foreground rounded-xl border border-border hover:bg-muted transition-colors disabled:opacity-50"
          >
            <BellOff className="w-3.5 h-3.5" />
            {t("alerts.unsubscribe")}
          </button>
        </div>
      ) : (
        <button
          onClick={subscribe}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 text-white font-bold text-sm rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-50"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Bell className="w-4 h-4" />
              {t("alerts.enable")}
            </>
          )}
        </button>
      )}
    </motion.div>
  )
}
