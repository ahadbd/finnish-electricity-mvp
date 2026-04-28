import { MetadataRoute } from "next"
import { FINNISH_CITIES } from "@/lib/cities"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sahkohinta.fi"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "hourly", priority: 1.0 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/tietosuoja`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/kayttoehdot`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ]

  // City pages — each is a unique SEO entry point
  const cityPages: MetadataRoute.Sitemap = FINNISH_CITIES.map((city) => ({
    url: `${SITE_URL}/sahko/${city.slug}`,
    lastModified: now,
    changeFrequency: "hourly" as const,
    priority: 0.9,
  }))

  return [...staticPages, ...cityPages]
}
