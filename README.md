# NailSalonMap.com

**The Nail Salon Directory That Actually Gets You In.**

A professional, SEO-optimized nail salon directory built for Southwest Ohio with national expansion architecture.

## 🎯 MVP Features

### Public Site
- **Homepage** with search by city/zip and featured salons
- **Search & Filter** by city, services, ratings
- **Salon Listing Pages** with details, hours, photos, reviews
- **City Pages** (`/salons-in-cincinnati`, etc.) — SEO goldmines
- **Service Pages** (`/gel-nails-in-ohio`, etc.) — content targeting
- **Blog** with 5-10 SEO-optimized posts

### Salon Owner Dashboard
- View and edit salon listing
- Manage photos, hours, services
- View analytics (views, clicks, calls, bookings)
- Premium upgrade for $49/month
- Review management and responses

### Admin Dashboard
- Approve new listings
- Manage premium subscriptions
- View revenue and analytics
- Manage users and content

## 🛠️ Tech Stack

- **Frontend:** Next.js 14+ (TypeScript, Tailwind CSS)
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel (free tier)
- **Payments:** Stripe
- **Auth:** Supabase Auth
- **SEO:** Built-in with Next.js App Router + schema markup

## 📦 Installation

### Prerequisites
- Node.js 18+
- Supabase account (free tier)
- Vercel account (free tier)
- Stripe account (free tier)

### Local Setup

```bash
cd nailsalonmap
npm install
```

### Environment Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Database Setup

1. In Supabase, go to SQL Editor
2. Paste the contents of `docs/DATABASE_SCHEMA.sql`
3. Run the query

### Seed Database

```bash
npm run seed
```

This adds 20-30 test salons in Southwest Ohio cities.

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
nailsalonmap/
├── app/
│   ├── layout.tsx           # Main layout with nav/footer
│   ├── page.tsx             # Homepage
│   ├── search/page.tsx       # Search page
│   ├── salons/[id]/page.tsx  # Salon detail
│   ├── salons-in-[city]/     # Dynamic city pages (SEO)
│   ├── [service]-in-ohio/    # Dynamic service pages (SEO)
│   ├── blog/                 # Blog pages
│   ├── owner/                # Salon owner pages (signup, dashboard)
│   ├── admin/                # Admin dashboard
│   ├── api/                  # API routes
│   └── globals.css           # Global styles
├── components/               # Reusable components
├── lib/
│   ├── supabase.ts          # Supabase client
│   ├── types.ts             # TypeScript types
│   └── utils.ts             # Utility functions
├── content/
│   ├── blog/                # Blog post markdown files
│   └── emails/              # Email templates
├── docs/
│   ├── DATABASE_SCHEMA.sql  # Database setup
│   ├── DEPLOYMENT.md        # Vercel deployment
│   ├── ADMIN_GUIDE.md       # Admin operations
│   └── OWNER_GUIDE.md       # Salon owner guide
└── public/
    ├── icons/               # Favicon, icons
    └── images/              # Static images
```

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy!

See `docs/DEPLOYMENT.md` for detailed steps.

## 📝 Blog Posts (Ready to Write)

1. **"Best Nail Salons in Southwest Ohio"** — Target: "nail salons near me"
2. **"Best Gel Nails in Cincinnati"** — City-specific
3. **"Gel vs Acrylic Nails: Which is Right for You?"** — Educational
4. **"Dip Powder Nails: Everything You Need to Know"** — Service guide
5. **"Nail Extension Styles Explained"** — Visual guide
6. **"How to Find a Salon That Actually Listens"** — Witty, shareable
7. **"Local Nail Salons: Supporting Small Business"** — Community angle
8. **More as needed** for full coverage

Blog files stored in `content/blog/` as markdown. See `docs/BLOG_GUIDE.md` for format.

## 💳 Premium Subscription

**$49/month** includes:
- Featured placement on city pages
- Extra photo slots (20 vs 5)
- Booking button integration
- Review management & responses
- Advanced analytics
- Priority support

Managed through Stripe with automatic billing and cancellation.

## 📊 SEO Strategy

1. **On-page SEO:** Dynamic meta tags, schema markup on all pages
2. **City Pages:** Auto-generated for every city, link-rich
3. **Service Pages:** Auto-generated for every service, content-optimized
4. **Blog Posts:** 1000-2000 word, keyword-targeted articles
5. **Technical:** Fast load times (Vercel), mobile-responsive, structured data
6. **Google Search Console:** Set up for monitoring

## 📧 Email Templates

Pre-written templates in `content/emails/`:
- **salon-claim-invite.html** — Outreach to claim listing
- **new-review-notification.html** — Notify salon of reviews
- **premium-signup-confirmation.html** — Premium purchase confirmation
- **monthly-analytics-report.html** — Analytics digest

All templates use `[CITY]`, `[SALON_NAME]` placeholders for personalization.

## 🔐 Security

- Supabase Auth for user management
- Row-level security (RLS) on all tables
- Stripe webhook validation
- Environment variables for secrets
- CORS configured for Vercel

## 📞 Support & Onboarding

See documentation:
- **Admin:** `docs/ADMIN_GUIDE.md` — Platform management
- **Salon Owners:** `docs/OWNER_GUIDE.md` — How to manage listings
- **Technical:** `docs/DEPLOYMENT.md` — Deployment & troubleshooting

## 🌍 National Expansion Ready

Architecture is built to scale nationally:
- Database structure supports unlimited cities/regions
- City page template auto-generates for any city
- Service filtering works at national scale
- Analytics track per-region performance
- Email templates parameterized for personalization

Just add new cities/regions and content, no code changes needed.

## 📈 Launch Checklist

- [ ] Domain (NailSalonMap.com) pointed to Vercel
- [ ] Database seeded with 20-30 test SW Ohio salons
- [ ] Blog published (5-10 posts)
- [ ] Google Search Console set up
- [ ] Email templates tested
- [ ] Admin dashboard verified
- [ ] Salon dashboard verified
- [ ] Premium subscription flow tested (Stripe)
- [ ] Mobile responsiveness verified
- [ ] Schema markup validated
- [ ] Analytics connected

## 📄 License

MIT

## 🤝 Contributing

This is a personal project. Contributions welcome via pull requests.

---

**Built with ❤️ for nail salon owners and customers in Southwest Ohio.**
