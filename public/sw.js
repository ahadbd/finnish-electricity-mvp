/// <reference lib="webworker" />

const sw = self as unknown as ServiceWorkerGlobalScope

sw.addEventListener("push", (event) => {
  if (!event.data) return

  const data = event.data.json()

  const options: NotificationOptions = {
    body: data.body || "Sähkön hinta on muuttunut!",
    icon: data.icon || "/icon-192.png",
    badge: data.badge || "/icon-72.png",
    tag: "price-alert",
    renotify: true,
    data: {
      url: data.url || "/",
    },
    actions: [
      { action: "open", title: "Katso hinta" },
      { action: "dismiss", title: "Sulje" },
    ],
  }

  event.waitUntil(sw.registration.showNotification(data.title || "⚡ Sähköhinta.fi", options))
})

sw.addEventListener("notificationclick", (event) => {
  event.notification.close()

  if (event.action === "dismiss") return

  const url = event.notification.data?.url || "/"

  event.waitUntil(
    sw.clients.matchAll({ type: "window" }).then((clients) => {
      // Focus existing tab if available
      for (const client of clients) {
        if (client.url.includes("sahkohinta") && "focus" in client) {
          return client.focus()
        }
      }
      // Otherwise open new tab
      return sw.clients.openWindow(url)
    })
  )
})
