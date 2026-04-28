# 🇫🇮⚡ Finnish Electricity MVP

Real-time Finnish electricity price tracker with affiliate monetization, admin dashboard, blog, SEO, and GDPR compliance.

## 🚀 Quick Start

1. **Clone & Install**
   ```bash
   git clone https://github.com/ahadbd/finnish-electricity-mvp.git
   cd finnish-electricity-mvp
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

3. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init_mvp
   npx ts-node prisma/seed.ts
   ```

4. **Run Locally**
   ```bash
   npm run dev
   # Visit: http://localhost:3000
   # Admin: http://localhost:3000/admin/login (admin@local.fi / Admin123!)
   ```

## 📦 Tech Stack

- **Framework**: Next.js 16+ App Router
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js v5 (Credentials)
- **Styling**: Tailwind CSS 4 + next-themes (Dark Mode)
- **Charts**: Recharts
- **Email**: Resend + React Email
- **Analytics**: Vercel Analytics + Speed Insights + Sentry
- **Payments**: Stripe (subscriptions)
- **SEO**: Dynamic metadata, JSON-LD, sitemaps
- **Deployment**: Vercel (Edge Functions + Cron Jobs)

## 🔑 Environment Variables

See `.env.example` for all required variables. Key ones:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `RESEND_API_KEY`: Email service
- `STRIPE_SECRET_KEY`: Payment processing
- `CRON_SECRET`: Protect cron endpoints

## 🗄️ Database Schema

16 tables including:
- `User`, `Provider`, `Post`, `AdSlot`, `SiteConfig`
- `ClickLog`, `PriceSnapshot`, `UserPreference`
- `GSCAnalytics`, `UptimeMonitor`, `ConsentLog`

## 🛡️ Compliance

- GDPR-ready: hashed IPs, consent logging, data export endpoints
- Finnish pricing: 25.5% VAT included in all displays
- Disclaimer: Clear notice about transmission fees not included

## 🌍 Deployment

1. Push to GitHub main branch
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy! Cron jobs auto-register via `vercel.json`

## 📈 Monitoring

- **Uptime**: UptimeRobot API sync (5-min intervals)
- **Performance**: Vercel Speed Insights + Web Vitals widget
- **Errors**: Sentry integration with source maps
- **SEO**: GSC API sync for query analytics

## 🤝 Contributing

1. Fork the repo
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file.

---

Built with ❤️ for the Finnish energy market. 🇫🇮⚡
