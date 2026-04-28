import { withSentryConfig } from "@sentry/nextjs"
import type { NextConfig } from "next"

const config: NextConfig = {
  images: { 
    remotePatterns: [{ protocol: "https", hostname: "**" }], 
    formats: ["image/avif", "image/webp"] 
  },
  async headers() { 
    return [{ 
      source: "/:path*", 
      headers: [
        { key: "X-Frame-Options", value: "DENY" }, 
        { key: "X-Content-Type-Options", value: "nosniff" }
      ] 
    }] 
  }
}

export default withSentryConfig(config, { 
  org: "ahadbd", 
  project: "finnish-electricity-mvp", 
  authToken: process.env.SENTRY_AUTH_TOKEN, 
  silent: true 
})
