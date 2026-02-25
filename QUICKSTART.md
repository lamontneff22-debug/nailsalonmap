# NailSalonMap - Quick Start Guide

## Get Running in 5 Minutes (Local Development)

### Prerequisites
- Node.js 18+
- Git

### 1. Install Dependencies
```bash
cd nailsalonmap
npm install
```

### 2. Set Up Environment
```bash
cp .env.example .env.local
```

For local development without Supabase/Stripe integration:
```env
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder
SUPABASE_SERVICE_KEY=placeholder
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
STRIPE_SECRET_KEY=sk_test_placeholder
STRIPE_WEBHOOK_SECRET=whsec_placeholder
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) ✅

---

## Site Navigation

**Public Pages:**
- `/` — Homepage
- `/search` — Search salons
- `/salons/[id]` — Salon detail
- `/salons-in-cincinnati` — Cincinnati salons
- `/salons-in-dayton` — Dayton salons
- `/salons-in-springfield` — Springfield salons
- `/gel-nails-in-ohio` — Gel nails service page
- `/blog` — Blog home
- `/blog/best-nail-salons-southwest-ohio` — Sample blog post

**Salon Owner Pages:**
- `/owner/signup` — Create account
- `/owner/login` — Sign in
- `/owner/dashboard` — Dashboard (after login)

**Admin Pages:**
- `/admin` — Admin dashboard

---

## Project Structure Overview

```
nailsalonmap/
├── app/                    # Next.js App Router pages
├── lib/                    # Utilities (Supabase, types)
├── content/                # Blog posts & email templates
├── docs/                   # Detailed guides
├── scripts/                # Database seed scripts
├── package.json            # Dependencies
├── README.md              # Full documentation
└── DELIVERABLES.md        # What was built
```

---

## Building the Project

```bash
npm run build
npm start
```

---

## Before Production Deployment

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Run SQL from `docs/DATABASE_SCHEMA.sql`
   - Get API credentials → Add to `.env.local`

2. **Create Stripe Account**
   - Go to [stripe.com](https://stripe.com)
   - Get API keys
   - Create product ($49/month subscription)
   - Set up webhook
   - Add to `.env.local`

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/nailsalonmap.git
   git push -u origin main
   ```

4. **Deploy to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import GitHub repo
   - Add environment variables
   - Click Deploy

**See `docs/DEPLOYMENT.md` for complete step-by-step instructions.**

---

## Common Tasks

### Add a New Page
```bash
# Create new route
mkdir app/new-page
touch app/new-page/page.tsx
```

### Add Blog Post
```bash
# Add markdown file
touch content/blog/my-post.md
```

Edit with frontmatter:
```markdown
---
title: "Post Title"
slug: "post-slug"
seo_title: "SEO Title"
seo_description: "Description"
excerpt: "Short excerpt"
published: true
published_at: "2025-02-24"
---

# Content here...
```

### Update Styles
Edit `app/globals.css` for global styles or update `tailwind.config.ts` for theme.

### Add API Route
```bash
touch app/api/my-route/route.ts
```

---

## Key Features to Explore

- **SEO:** Check `app/layout.tsx` for metadata export
- **Dynamic Routes:** See `app/salons-in-[city]/page.tsx`
- **Responsive Design:** Open in mobile view, uses Tailwind grid
- **Blog System:** Markdown files in `content/blog/`
- **Email Templates:** HTML in `content/emails/`

---

## Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Build fails?**
```bash
rm -rf .next
npm run build
```

**Need TypeScript help?**
- Check `lib/types.ts` for interfaces
- Enable "TypeScript" extension in VS Code

---

## Next Steps

1. **Test the app locally** — Navigate all pages
2. **Read documentation** — See `README.md` and `docs/`
3. **Deploy to production** — Follow `docs/DEPLOYMENT.md`
4. **Add real Supabase/Stripe** — Replace environment variables
5. **Customize branding** — Edit `tailwind.config.ts` and `app/layout.tsx`

---

## Resources

- Next.js Docs: [nextjs.org](https://nextjs.org)
- Tailwind CSS: [tailwindcss.com](https://tailwindcss.com)
- Supabase Docs: [supabase.com/docs](https://supabase.com/docs)
- Stripe Docs: [stripe.com/docs](https://stripe.com/docs)

---

**Questions?** Check the docs in `/docs` or review the code—it's well-commented! 🚀
