# Admin Guide - NailSalonMap

## Overview

The Admin Dashboard is your control center for managing the NailSalonMap platform. Here's everything you need to know.

## Accessing the Admin Dashboard

1. Go to `https://nailsalonmap.com/admin`
2. Log in with your admin credentials
3. You'll see the main dashboard with key metrics

**Admin users:** Currently managed by database role. Contact platform owner to add new admins.

## Dashboard Sections

### 1. Overview Tab

**Key Metrics:**
- **Total Salons:** All active salon listings
- **Premium Salons:** Salons with active premium subscriptions
- **Monthly Revenue:** Stripe payments received this month
- **Pending Approvals:** New salons awaiting your review

**Quick View Stats:**
- Total site views (monthly)
- Click-throughs to salon pages
- Conversion rate (views → contacts)

### 2. Salons Tab

Browse all salon listings with ability to:

**Search & Filter:**
- Search by salon name, city, or owner email
- Filter by premium status
- Filter by approval status

**Actions per Salon:**
- **Edit:** Update listing details
- **Approve:** Verify and activate new listings
- **Suspend:** Temporarily disable if needed
- **Delete:** Remove spam or duplicate listings
- **View Analytics:** See clicks, calls, bookings for that salon

### 3. Revenue Tab

**Financial Overview:**
- Lifetime revenue total
- Monthly revenue breakdown
- Per-salon subscription status
- Upcoming renewal dates

**Actions:**
- Export revenue data to CSV
- View Stripe payment history
- Manage failed payments (follow-up needed)
- Process refunds if needed

**Important:** Do not manually adjust salons' premium status. Let Stripe handle billing cycles.

### 4. Approvals Tab

New salon listings appear here awaiting review.

**Review Process:**
1. Read salon details (name, address, contact, services)
2. Check if email is legitimate
3. Verify address is valid and in our service area
4. Look for spam indicators:
   - Generic names like "Nails and More"
   - Fake emails or phone numbers
   - Too many similar listings from one email
5. Click **Approve** or **Reject**

**Approval Best Practices:**
- Approve legitimate salons same day
- Reject spam/duplicates without delay
- Add comments for rejected salons explaining why
- Email owners with next steps

**Rejection Email Template:**
```
Subject: NailSalonMap Listing - Needs Verification

Hi [OWNER],

Thank you for submitting your salon to NailSalonMap. We need to verify a few details before activating your listing:

[Reason: address outside service area / phone number incomplete / etc.]

Please reply with [specific info needed], and we'll activate your listing right away.

Best,
NailSalonMap Admin
```

### 5. Analytics Tab

**Traffic Analysis:**
- Monthly views by city
- Service searches (what customers are looking for most)
- Device breakdown (mobile vs desktop)
- Traffic sources (direct, search, social)

**Salon Performance:**
- Top salons by views/clicks
- Lowest-rated salons (opportunity for outreach)
- Newest salons (check their performance)

**Use Cases:**
- Identify which services/cities need more content
- Spot high-performing salons to feature
- Find underperforming salons to contact with tips
- Plan expansion areas

## Common Admin Tasks

### Approving a New Salon

1. Go to **Approvals** tab
2. Review details
3. If legitimate: Click **Approve**
4. Auto-sends owner confirmation email
5. Listing goes live on platform

### Handling Spam

1. Identify suspicious listings (generic names, invalid info)
2. Click **Reject**
3. Add note: "Duplicate listing / Spam / Outside service area"
4. Owner will see rejection reason if they check

### Managing Premium Subscriptions

**Do NOT manually manage premium status.** Stripe handles this automatically via webhook.

**If there's a problem:**
- Check Stripe dashboard directly
- Verify payment method on file
- Contact salon owner if payment failed
- Document action taken

### Responding to Salon Owner Issues

**Owners may email:**
- "Can you change my hours?"
- "Can you add photos?"
- "Can you take down negative reviews?"

**Standard Responses:**
- **Hours/Photos/Details:** "You can update these in your dashboard under 'Listing' → 'Edit'. If you need help, reply with your email and I'll guide you."
- **Reviews:** "We don't remove negative reviews, but you can respond to them in your dashboard. Would you like tips on how to respond professionally?"
- **Premium Features:** "That's available with our Premium plan ($49/month). Upgrade here: [link]"

### Outreach Campaign: Contact Low-Rated Salons

Salons with ratings below 4.0 might appreciate help:

1. Export salon list from **Salons** tab
2. Filter for rating < 4.0
3. Send email template:

```
Subject: [SALON_NAME] - Let's Improve Your Reviews

Hi [OWNER],

We noticed [SALON_NAME] has some recent feedback that might help you improve. Our data shows customers are concerned about [specific theme from reviews].

Here are some ideas:
1. [Specific suggestion from reviews]
2. [Specific suggestion from reviews]
3. Respond to reviews in your NailSalonMap dashboard to show you care

Want to upgrade to Premium? Premium members get dedicated review management support. [Link]

Best,
NailSalonMap
```

## Monthly Checklist

- [ ] Review pending approvals (weekly)
- [ ] Check analytics for trends
- [ ] Verify revenue received in Stripe
- [ ] Remove spam listings
- [ ] Contact underperforming salons
- [ ] Update blog with timely content
- [ ] Monitor Google Search Console for errors
- [ ] Check support email for issues

## Database Access

If you need to make direct database changes:

1. Go to Supabase console
2. Use SQL editor (with caution!)
3. Always test SELECT before UPDATE/DELETE
4. Log major changes in `docs/ADMIN_LOG.md`

**Dangerous actions (don't do these):**
- DELETE salon without approval workflow
- Manually change premium_expires_at
- Bulk delete reviews
- Change user roles without verification

## Stripe Integration

**Access Stripe Dashboard:**
1. Go to [stripe.com/dashboard](https://stripe.com/dashboard)
2. Switch to "Live Mode" (not Test mode)
3. Key items to monitor:
   - Payments page: Verify subscriptions are processing
   - Customers: See subscription status per salon
   - Events: Check webhooks are firing correctly

**If Webhook Fails:**
- Payment processes but premium status doesn't update
- Check Stripe "Webhooks" section
- Resend the webhook manually
- Contact engineering to debug

## Email Management

**Outgoing Emails:**
- Approval confirmations: Automatic via webhook
- Premium signup confirmation: Automatic via Stripe
- Rejection notices: Send manually from Approvals tab
- Marketing: Use SendGrid template from `content/emails/`

**Receiving Emails:**
- Salon owner support: hello@nailsalonmap.com
- Billing issues: billing@nailsalonmap.com
- Spam/Reports: abuse@nailsalonmap.com

## Performance Targets (MVP)

Aim for these during launch:

| Metric | Target |
|--------|--------|
| Approval turnaround | < 24 hours |
| Spam detection rate | > 95% |
| Revenue per premium salon | $49/month |
| Page load time | < 2 seconds |
| Uptime | 99.5%+ |

## Escalation & Support

**Issue Type → Action:**

| Issue | Action |
|-------|--------|
| Billing dispute | Check Stripe, email customer with explanation |
| Tech bug | Log in GitHub issues, assign priority |
| Salon complaint | Investigate in database, respond professionally |
| Review takedown request | Decline (don't remove honest reviews) |
| Data privacy request | Check GDPR policy, coordinate with dev |

## Contacts & Resources

- **Stripe Support:** [stripe.com/support](https://stripe.com/support)
- **Supabase Support:** [supabase.com/support](https://supabase.com/support)
- **Vercel Deployment:** [vercel.com/dashboard](https://vercel.com/dashboard)
- **Google Search Console:** [search.google.com/search-console](https://search.google.com/search-console)

---

**Questions?** Post in the internal Slack or email admin@nailsalonmap.com
