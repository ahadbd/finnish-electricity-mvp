# 💰 Monetization Roadmap — Sähköhinta.fi

## Revenue Model Overview

```mermaid
graph LR
    A[Sähköhinta.fi] --> B[🖥 AdSense<br/>Display Ads]
    A --> C[🤝 Affiliate<br/>Commission per signup]
    A --> D[💎 Micro-SaaS<br/>Premium subscriptions]
    B --> E["€500-2000/mo<br/>(50K+ visits)"]
    C --> F["€20-80 per lead<br/>(electricity signup)"]
    D --> G["€4.99/mo<br/>(price alerts + analytics)"]
```

---

## 🔴 Critical Missing (Legal / Launch Blockers)

### 1. GDPR Cookie Consent Banner
**Status:** ❌ None exists  
**Why critical:** Finnish/EU law. AdSense will reject your site without it. `ConsentLog` model exists in Prisma but nothing renders.  
**Build:** Cookie consent banner → store consent → conditionally load AdSense/Analytics scripts  
**Effort:** 2h

### 2. Privacy Policy & Terms Pages
**Status:** ❌ Missing  
**Why critical:** AdSense application requirement. Also needed for affiliate programs.  
**Build:** `/tietosuoja` (privacy) and `/kayttoehdot` (terms) static pages  
**Effort:** 1h

### 3. Sitemap.xml & robots.txt
**Status:** ❌ Missing  
**Why critical:** Google won't index your city pages properly. You're leaving 80%+ of organic traffic on the table.  
**Build:** Dynamic sitemap with all city routes, blog posts, main pages  
**Effort:** 30min

---

## 🟡 AdSense Revenue (Display Ads)

### 4. Ad Slot Placements
**Status:** ❌ `AdSlot` model exists in DB, zero ad code on the page  
**Where to place ads:**
| Slot | Location | Format | Est. RPM |
|------|----------|--------|----------|
| `above-chart` | Between StatusBadge and PriceChart | Leaderboard 728×90 | €3-8 |
| `in-content` | Between PlanComparison and Newsletter | In-article 300×250 | €2-5 |
| `sidebar-top` | Top of aside column | Medium Rectangle 300×250 | €4-10 |
| `footer-banner` | Above footer | Large Banner 970×90 | €1-3 |
| `mobile-anchor` | Bottom sticky on mobile | Anchor Ad | €5-15 |

**Build:** Create `<AdSlot name="..." />` component that conditionally renders based on:
- User consent status
- `AdSlot.isActive` in DB (admin toggle)
- Premium users see NO ads (upsell incentive)

### 5. Google Analytics 4 Setup
**Status:** ⚠️ Vercel Analytics exists but no GA4  
**Why needed:** AdSense requires GA4 for approval. Also needed for affiliate conversion tracking.  
**Build:** GA4 snippet loaded conditionally on consent  

---

## 🟡 Affiliate Marketing Revenue

> Finnish electricity signup commissions are **€20-80 per lead**. This is your highest-value revenue stream.

### 6. Real Affiliate Links with UTM Tracking
**Status:** ⚠️ `/out/[provider]` route exists but:
- Links point to generic homepages (fortum.fi, helen.fi)
- No UTM parameters (`?utm_source=sahkohinta&utm_campaign=sidebar`)
- No `ref=` affiliate codes
- IP is logged raw (GDPR violation)

**Fix:** Hash IPs, add real affiliate URLs with tracking params

### 7. Electricity Provider Comparison Table
**Status:** ❌ Missing — the highest-converting page element for affiliates  
**What it needs:**
- Full-width comparison table: Provider | Contract Type | Price c/kWh | Monthly Fee | Contract Length | Rating | CTA
- Sortable/filterable
- "Best for you" badge based on user's calculator input
- Links go through `/out/[provider]` for click tracking

### 8. Admin Panel: Provider CRUD
**Status:** ❌ Admin page is hardcoded placeholder (all numbers are static)  
**What it needs:**
- Add/edit/delete providers (name, link, logo, affiliate URL, commission rate)
- View click reports per provider
- Toggle providers active/inactive
- Revenue dashboard (clicks × estimated commission)

### 9. Blog SEO Content Factory
**Status:** ⚠️ 1 mock article only  
**Why critical:** Each blog post is a new search entry point. Finnish electricity queries have LOW competition.  
**Target articles (high affiliate conversion):**
| Title | Target Keyword | Monthly Searches (FI) |
|-------|---------------|----------------------|
| "Pörssisähkö vs kiinteä sähkö 2026" | pörssisähkö vai kiinteä | ~2,400 |
| "Paras sähkösopimus 2026" | paras sähkösopimus | ~1,900 |
| "Fortum vai Helen – kumpi on parempi?" | fortum vai helen | ~1,000 |
| "Sähkön hinta historia 2020-2026" | sähkön hinta historia | ~800 |
| "Miten vaihtaa sähköyhtiötä?" | sähköyhtiön vaihto | ~600 |

**Build:** TipTap blog editor in admin (deps already installed!) + SEO metadata fields

### 10. Exit-Intent Popup
**Status:** ❌ Missing  
**What:** When user moves mouse to close tab → show "Compare electricity deals and save €200/year" modal with top 3 affiliate providers  
**Conversion impact:** 5-15% of bouncing visitors see your affiliate offer

---

## 🟡 Micro-SaaS Revenue (Premium Subscriptions)

### 11. Push Notification Price Alerts
**Status:** ❌ `web-push` installed + `PushSubscription` model exists, zero UI  
**Free tier:** 1 alert ("notify when price < 3 c/kWh")  
**Premium tier:** Unlimited alerts, custom thresholds, SMS alerts  
**Build:** Service worker + notification permission UI + threshold settings

### 12. Stripe Checkout Integration
**Status:** ❌ `stripe` v22 is in package.json, `stripeCustomerId` field exists in `UserPreference`, zero implementation  
**Build:** `/api/stripe/checkout`, `/api/stripe/webhook`, pricing page  
**Price point:** €4.99/mo or €39/yr

### 13. Premium Feature: Historical Price Trends
**Status:** ❌ `PriceSnapshot` model collects daily data, no chart  
**Free tier:** Today's prices only  
**Premium tier:** 30-day / 90-day / 1-year trend charts with predictions  
**Build:** Cron job to snapshot daily prices + historical chart component

### 14. Premium Feature: Smart Consumption Dashboard
**Status:** ❌ Missing  
**What:** User enters monthly consumption → app shows optimal usage schedule, estimated bill, month-over-month tracking  
**Build:** User registration + consumption tracking page

### 15. Premium Feature: Email Price Digest
**Status:** ❌ `resend` + `@react-email/components` installed, `digestFrequency` field exists, zero implementation  
**Free tier:** Weekly digest  
**Premium tier:** Daily digest + personalized recommendations  
**Build:** Cron job + React Email templates + Resend API

---

## 🔵 SEO & Traffic Growth

### 16. Dynamic City Pages (50+ Cities)
**Status:** ⚠️ Only Helsinki & Tampere hardcoded in nav  
**Opportunity:** Create pages for every Finnish city/town. Same price data, different SEO keywords.  
**Target:** `/sahko/espoo`, `/sahko/turku`, `/sahko/oulu`, `/sahko/jyvaskyla`, etc.  
**Build:** City list config → auto-generate routes + nav links

### 17. Open Graph Images (Social Sharing)
**Status:** ❌ Missing  
**What:** When someone shares the site on Facebook/Twitter, show a dynamic image with today's price  
**Build:** `opengraph-image.tsx` with current price rendered on a branded card

### 18. PWA / Service Worker
**Status:** ❌ Missing  
**What:** Install as app on phone → return users → more pageviews → more ad revenue  
**Build:** `manifest.json` + service worker for offline price caching

---

## Priority Execution Order

### Week 1 — Launch Revenue (€0 → First €)
| # | Item | Revenue Impact | Effort |
|---|------|---------------|--------|
| 1 | GDPR Cookie Consent | 🚫 Blocker | 2h |
| 2 | Privacy Policy + Terms | 🚫 Blocker | 1h |
| 3 | Sitemap + robots.txt | 🔍 SEO | 30min |
| 5 | GA4 Setup | 📊 Tracking | 30min |
| 4 | AdSense ad slots (5 positions) | 💰 €500-2000/mo | 3h |
| 6 | Real affiliate links + UTM | 💰 €20-80/lead | 2h |

### Week 2 — Affiliate Maximization
| # | Item | Revenue Impact | Effort |
|---|------|---------------|--------|
| 7 | Provider comparison table | 💰💰 Highest conversion | 4h |
| 8 | Admin CRUD for providers | 🛠 Operations | 4h |
| 10 | Exit-intent popup | 💰 +5-15% conversions | 2h |
| 16 | 50+ city pages | 🔍 5x organic traffic | 3h |

### Week 3 — SaaS Subscriptions ✅
| # | Item | Revenue Impact | Effort | Status |
|---|------|---------------|--------|--------|
| 11 | Push notification alerts | 💎 Free→Premium hook | 4h | ✅ `PriceAlertBanner` + `/api/push/*` + `sw.js` |
| 12 | Stripe checkout | 💰 Recurring revenue | 3h | ✅ `/premium` + `/api/stripe/*` |
| 15 | Email price digest | 💎 Retention | 3h | ✅ `/api/email/digest` + unsubscribe |
| 13 | Historical price trends | 💎 Premium feature | 3h | ✅ `/api/cron/snapshot` + `/api/prices/history` |

### Week 4 — Growth & Polish
| # | Item | Revenue Impact | Effort |
|---|------|---------------|--------|
| 9 | Blog content (5 articles) | 🔍 Long-tail SEO | 5h |
| 17 | OG images | 📱 Social traffic | 2h |
| 18 | PWA | 📱 Return visitors | 2h |
| 14 | Consumption dashboard | 💎 Premium value | 4h |

---

## Estimated Monthly Revenue (at 50K visits/mo)

| Stream | Conservative | Optimistic |
|--------|-------------|-----------|
| AdSense (5 ad slots) | €400 | €1,500 |
| Affiliate commissions (1% conversion × €40 avg) | €200 | €2,000 |
| Premium subs (100 users × €4.99) | €499 | €2,000 |
| **Total** | **€1,099** | **€5,500** |

> **Key insight:** In the Finnish electricity niche, affiliate commissions are the biggest earner. One electricity signup = €20-80 commission. Focus on the comparison table and provider partnerships first.
