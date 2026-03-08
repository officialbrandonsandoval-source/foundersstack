# FoundersStack — Affiliate SEO Site
**Built by Dominus Sui | March 8, 2026**

Autonomous affiliate SEO machine. Agent writes pages, pushes to GitHub, Vercel deploys automatically.
No manual deployment ever needed.

---

## Brandon's One-Time Setup (45 minutes total)

### Step 1: Register Domain (~5 min)
Go to Namecheap or Vercel Domains and register one of:
- `foundersstack.io` (~$15/yr) ← recommended
- `solostack.io`
- `founderskit.io`

### Step 2: Create GitHub Repo (~5 min)
1. Go to github.com/officialbrandonsandoval-source
2. New repo → name: `foundersstack` → Public → Create
3. Clone this folder into it:
```bash
cd /Users/brandonsandoval/.openclaw/workspace/affiliate-seo/site
git init
git remote add origin https://github.com/officialbrandonsandoval-source/foundersstack.git
git add .
git commit -m "Initial scaffold — 3 pages live"
git push -u origin main
```

### Step 3: Connect Vercel (~5 min)
1. Go to vercel.com → New Project
2. Import from GitHub: `foundersstack`
3. Framework: Next.js (auto-detected)
4. Add environment variable: `SITE_URL=https://foundersstack.io` (or whatever domain you register)
5. Deploy

After this, every GitHub push auto-deploys. **Agent writes and pushes → page is live in 90 seconds.**

### Step 4: Apply to Affiliate Programs (~25 min, 5 min each)
Apply to all five now. Approval takes 1-7 days.

| Program | Apply Link |
|---|---|
| HubSpot | https://www.hubspot.com/partners/affiliates |
| Shopify | https://www.shopify.com/affiliates |
| Monday.com | https://monday.com/affiliate |
| ConvertKit | https://convertkit.com/affiliates |
| Notion | Search "Notion PartnerStack" |

### Step 5: Drop Affiliate Links into Config (~5 min)
Once approved, open `lib/affiliate-config.ts` and replace every `PLACEHOLDER_*` with your actual affiliate URL.

Also update these in the content files (search for `PLACEHOLDER_`):
- `content/hubspot-vs-salesforce.mdx`
- `content/monday-vs-asana.mdx`
- `content/notion-ai-review.mdx`

Then push: `git add . && git commit -m "Add affiliate links" && git push`

---

## How It Works After Setup

**Weekly rhythm (fully automated):**
- Monday 7 AM — Agent researches 2 new keywords, writes 2 new pages, commits + pushes → Vercel deploys
- Wednesday 7 AM — Agent refreshes any pages that have started ranking
- Friday 2 PM — Agent checks Vercel analytics, logs findings to #build-status

Every page deployed = permanent passive asset.

---

## Pages Live at Launch

| Page | File | Target Keyword |
|---|---|---|
| HubSpot vs Salesforce (solo founder angle) | `hubspot-vs-salesforce.mdx` | hubspot vs salesforce solo founder |
| Monday.com vs Asana 2026 | `monday-vs-asana.mdx` | monday.com vs asana small business |
| Notion AI Review (founder) | `notion-ai-review.mdx` | notion ai review 2026 founder |

---

## File Structure

```
affiliate-seo/site/
├── app/
│   ├── layout.tsx          — Root layout, header, footer, SEO metadata
│   ├── page.tsx            — Homepage (lists all reviews)
│   ├── globals.css         — Tailwind + base styles
│   └── [slug]/
│       └── page.tsx        — Dynamic page renderer (reads MDX from content/)
├── components/
│   ├── AffiliateCTA.tsx    — Blue CTA button with optional subtext
│   └── AffiliateDisclosure.tsx — FTC-required disclosure footer
├── content/
│   ├── hubspot-vs-salesforce.mdx   ← Page 1
│   ├── monday-vs-asana.mdx          ← Page 2
│   └── notion-ai-review.mdx         ← Page 3
├── lib/
│   ├── affiliate-config.ts  — Affiliate links config (Brandon fills this in)
│   └── content.ts           — MDX reader utilities
├── next.config.js
├── tailwind.config.ts
├── next-sitemap.config.js
└── package.json
```

---

## Revenue Projections (Reminder)

| Month | Pages | Est. Commissions |
|---|---|---|
| 1 | 8-10 | $0-50 (indexing) |
| 2 | 18-20 | $50-200 |
| 3 | 28-30 | $200-600 |
| 6 | 55-60 | $800-2,000 |
| 12 | 100+ | $2,000-5,000/mo |

Passive. Compounds. Brandon doesn't touch it after setup.

---

*Built by Dominus Sui | March 8, 2026*
*Next: Agent runs weekly cron from March 10*
