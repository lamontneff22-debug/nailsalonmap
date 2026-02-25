# Deployment Guide - NailSalonMap

## Prerequisites

Before deploying, make sure you have:

- [ ] GitHub account (for version control)
- [ ] Supabase account (database)
- [ ] Vercel account (hosting)
- [ ] Stripe account (payments)
- [ ] Domain name (nailsalonmap.com)
- [ ] All environment variables ready

## Step 1: Prepare Your Repository

### Initialize Git

```bash
cd nailsalonmap
git init
git add .
git commit -m "Initial commit: NailSalonMap MVP"
git branch -M main
```

### Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `nailsalonmap`
3. Make it private
4. Don't initialize with README (we have one)
5. Click "Create repository"
6. Follow instructions to push existing repository

```bash
git remote add origin https://github.com/YOUR_USERNAME/nailsalonmap.git
git push -u origin main
```

## Step 2: Set Up Supabase

### Create Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Name: `nailsalonmap`
4. Database password: Strong, unique, save it!
5. Region: Choose closest to your users (us-east-1 for Ohio)
6. Click "Create new project"

### Wait for Project to Initialize

Takes 2-3 minutes. You'll see a loading indicator.

### Run Database Schema

1. Once project is ready, go to **SQL Editor**
2. Click "New query"
3. Paste entire contents of `docs/DATABASE_SCHEMA.sql`
4. Click "Run" (▶ button)
5. Watch for success message

### Get Your Credentials

1. Go to **Project Settings** → **API**
2. Copy:
   - **Project URL** (NEXT_PUBLIC_SUPABASE_URL)
   - **anon key** (NEXT_PUBLIC_SUPABASE_ANON_KEY)
   - **service_role key** (SUPABASE_SERVICE_KEY)
3. Save these securely

### Set Up Authentication

1. Go to **Authentication** → **Providers**
2. Click "Email" (already enabled by default)
3. Scroll down to configure password requirements
4. Set "Minimum password length" to 8
5. Click "Save"

### Enable Realtime (Optional)

For live updates (reviews, ratings):

1. Go to **Replication** section
2. Enable tables you want to track in real-time
3. For MVP, enable: `reviews`, `salons`

## Step 3: Set Up Stripe

### Create Account

1. Go to [stripe.com](https://stripe.com)
2. Sign up or log in
3. Complete business information
4. Verify email

### Create API Keys

1. Go to **Developers** → **API Keys**
2. You'll see two sets:
   - **Test Mode** (for development)
   - **Live Mode** (for production)
3. Start with Test Mode keys
4. Copy:
   - **Publishable Key** (NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
   - **Secret Key** (STRIPE_SECRET_KEY)

### Create Product

1. Go to **Products**
2. Click "Create product"
3. Name: "NailSalonMap Premium"
4. Description: "Monthly premium listing features"
5. Pricing: $49/month (recurring)
6. Tax settings: Configure for Ohio if applicable

### Set Up Webhook

1. Go to **Developers** → **Webhooks**
2. Click "Add endpoint"
3. Endpoint URL: `https://nailsalonmap.vercel.app/api/webhooks/stripe` (update domain later)
4. Events to send: 
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.paid`
   - `invoice.payment_failed`
5. Click "Create endpoint"
6. Reveal webhook secret: copy to STRIPE_WEBHOOK_SECRET

**Note:** You'll need to update the webhook URL once you deploy to Vercel.

## Step 4: Deploy to Vercel

### Connect GitHub to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Paste your GitHub repo URL
4. Click "Continue"
5. Create a new Vercel project
6. Name: `nailsalonmap`
7. Framework Preset: **Next.js** (should auto-detect)

### Add Environment Variables

1. In the "Environment Variables" section, add all from `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
SUPABASE_SERVICE_KEY=xxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
NEXT_PUBLIC_APP_URL=https://nailsalonmap.vercel.app
```

2. Click "Deploy"

### Wait for Deployment

Vercel will:
1. Clone your repository
2. Install dependencies
3. Build your Next.js app
4. Deploy to a live URL

Takes 3-5 minutes. You'll get a unique URL like `nailsalonmap.vercel.app`.

## Step 5: Update Stripe Webhook URL

1. Go back to Stripe → **Developers** → **Webhooks**
2. Find the endpoint you created
3. Click "Edit"
4. Update URL to: `https://nailsalonmap.vercel.app/api/webhooks/stripe`
5. Save

## Step 6: Connect Your Domain

### Point Domain to Vercel

1. In Vercel dashboard, go to your project
2. Click **Settings** → **Domains**
3. Add domain: `nailsalonmap.com`
4. Vercel will show DNS records to add

### Update DNS at Your Domain Registrar

1. Log into your domain registrar (GoDaddy, Namecheap, etc.)
2. Go to DNS settings
3. Add the records Vercel provided:
   - **CNAME record** pointing to Vercel nameservers
   - Or **A records** if nameserver transfer
4. Save changes

DNS propagation takes 24-48 hours. In the meantime, your Vercel URL works.

## Step 7: Test Everything

### Manual Testing Checklist

- [ ] Homepage loads
- [ ] Search page works
- [ ] Can view salon details
- [ ] City pages display correctly
- [ ] Blog posts render
- [ ] Salon owner signup works
- [ ] Owner dashboard loads
- [ ] Admin dashboard loads
- [ ] Mobile responsive (check on phone)

### Test Stripe Integration

1. Go to owner signup
2. Sign up as new salon
3. Go to dashboard
4. Click "Upgrade to Premium"
5. Use test card: `4242 4242 4242 4242`
6. Expiration: Any future date
7. CVC: Any 3 digits
8. Verify:
   - Payment processed in Stripe dashboard
   - Salon marked Premium in database
   - Premium features enabled

### Check Supabase

1. Go to Supabase SQL Editor
2. Run:
   ```sql
   SELECT COUNT(*) FROM salons;
   SELECT COUNT(*) FROM users;
   SELECT COUNT(*) FROM blog_posts;
   ```
3. Verify data exists

### Google Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Click "URL prefix"
3. Enter: `https://nailsalonmap.com`
4. Verify ownership via DNS TXT record
5. Submit sitemap: `/sitemap.xml`

## Step 8: Set Up Monitoring

### Vercel Analytics

1. In Vercel dashboard → **Analytics**
2. Enable "Web Analytics" (free tier shows recent data)
3. Monitor page performance, Core Web Vitals

### Sentry (Error Tracking)

Optional but recommended for production:

1. Go to [sentry.io](https://sentry.io)
2. Create account
3. Create new project for Next.js
4. Install Sentry SDK:
   ```bash
   npm install @sentry/nextjs
   ```
5. Get DSN and add to environment variables
6. Errors will be tracked and alerted

### Google Analytics

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create property for nailsalonmap.com
3. Get measurement ID
4. Add to environment variables
5. Track user behavior, traffic sources, conversions

## Continuous Deployment

Once deployed, every push to `main` branch automatically:
1. Triggers Vercel build
2. Runs tests (if configured)
3. Deploys to production if successful
4. Sends alert if build fails

No manual deployment needed!

## Rollback if Issues

If deployment breaks something:

1. Vercel keeps 25 most recent deployments
2. Go to **Deployments** in Vercel
3. Find last working deployment
4. Click "Promote to Production"

Previous version is live again immediately.

## Scaling Later

As traffic grows:

1. **Database:** Supabase scales automatically (100+ concurrent users free)
2. **Hosting:** Vercel auto-scales
3. **CDN:** Vercel uses global CDN automatically
4. **Payments:** Stripe handles unlimited volume

No changes needed until you hit thousands of daily users.

## Troubleshooting

### Build Fails on Vercel

1. Check **Deployments** → Failed build → Logs
2. Common issues:
   - Missing environment variable (check spelling)
   - TypeScript error (run `npm run build` locally first)
   - Dependency issue (try `npm install` locally)

### "Cannot connect to Supabase"

1. Verify environment variables match exactly (copy/paste, no spaces)
2. Check Supabase project is running (go to dashboard)
3. Confirm anon key has correct permissions

### Stripe Webhook Not Firing

1. Check webhook URL is exact: `https://nailsalonmap.vercel.app/api/webhooks/stripe`
2. Verify endpoint is enabled in Stripe dashboard
3. Check logs in Stripe → **Webhooks** → **Attempts** tab
4. Try resending webhook manually

### Domain not pointing to Vercel

1. Wait 24-48 hours for DNS to propagate
2. Use [dnschecker.org](https://dnschecker.org) to verify DNS resolution
3. In Vercel, confirm domain shows "Valid Configuration"

## Production Checklist Before Launch

- [ ] All environment variables set in Vercel
- [ ] Database seeded with test data
- [ ] Blog posts published
- [ ] Domain pointing to Vercel
- [ ] Stripe webhook configured
- [ ] Email templates tested
- [ ] Mobile responsiveness verified
- [ ] Schema markup validated (check with [schema.org validator](https://validator.schema.org/))
- [ ] Google Search Console set up
- [ ] Analytics configured
- [ ] HTTPS verified (should be automatic)
- [ ] Sitemap submits to Google
- [ ] Team emails set up (admin@, support@, billing@)

## Going Live

When ready:

1. Seed production database with real salons
2. Deploy blog posts
3. Announce on social media
4. Reach out to local salons with claim emails
5. Monitor dashboard daily first week
6. Be ready for support questions

---

**Deployed successfully? Congratulations!** 🎉
