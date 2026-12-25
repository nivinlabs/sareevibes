# SareeVibes

Custom-built e-commerce store for **sareevibes.com** — sarees with a seller
back office to upload and maintain products.

## Architecture

| Layer | Choice |
|---|---|
| Storefront + back office | Next.js (App Router, TypeScript) |
| Database / auth / photo storage | Supabase (Postgres + Auth + Storage) — Phase 2 |
| Payments (UPI, cards, netbanking) | Razorpay — Phase 3 |
| Domain | sareevibes.com (Hostinger) |
| Hosting | Vercel (recommended) or a Hostinger VPS; point the domain's DNS at the host |

## What's here (Phase 1 — foundation)

- **Storefront:** home page with collections + featured sarees, `/shop` with
  category filters, `/product/[slug]` detail pages, and a working `/cart`
  (localStorage, quantities, totals). Checkout is stubbed until Razorpay.
- **Seller back office:** `/admin` dashboard, `/admin/products` catalogue
  table with stock/status, `/admin/products/new` upload/maintain form UI,
  `/admin/orders` skeleton.
- **Data:** `lib/products.ts` — a typed local catalogue with **sample**
  products and placeholder prices. The `Product` type maps 1:1 onto the
  planned Supabase `products` table.
- `index.html` is the Phase 0 static page, superseded by this Next.js app.
  It is kept only because the push tooling cannot delete files; it can be
  removed in the GitHub UI.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in when Supabase/Razorpay exist
npm run dev                  # http://localhost:3000
npm run build                # production build
npm run typecheck
```

## Deployment notes

- **Vercel:** import this repo, framework preset "Next.js", add the env vars
  from `.env.example`, then add `sareevibes.com` as a domain and update DNS
  at Hostinger as Vercel instructs.
- **Hostinger VPS:** run `npm run build && npm run start` behind a reverse
  proxy, or use Hostinger's Node.js hosting if the plan supports it.
  Basic shared hosting cannot run Next.js — the domain can stay at
  Hostinger while the app is hosted elsewhere.

## Roadmap

- [x] Phase 0 — static storefront page
- [x] Phase 1 — Next.js storefront + cart + back-office skeleton (sample data)
- [ ] Phase 2 — Supabase: product table, photo uploads, seller login (Auth),
      admin CRUD wired to the database
- [ ] Phase 3 — Razorpay checkout (UPI/cards), order creation, order
      management in the back office, email/WhatsApp order alerts
- [ ] Phase 4 — real catalogue (photos, prices, stock), SEO, analytics,
      coupons, reviews
