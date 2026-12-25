# SareeVibes

Custom-built e-commerce store for **sareevibes.com** — sarees with a seller
back office to upload and maintain products.

## Architecture (Phase 2)

Everything runs on the existing **Hostinger Business Web Hosting** (shared)
plan at no extra cost — no Supabase, no VPS, no third-party database:

```
sareevibes.com (Hostinger shared hosting, public_html/)
├── Static frontend   Next.js 15 + TypeScript, `output: 'export'`
│                     (home, shop, product pages, cart, /admin back office)
├── api/              Plain PHP 8 + PDO MySQL JSON API
│   ├── products.php        public catalogue (live products only)
│   ├── admin/login.php     seller login (PHP session)
│   ├── admin/products.php  create / edit / delete products
│   ├── admin/upload.php    product photo upload → ../sareevibes-uploads/
│   ├── image.php           serves uploaded photos (?f=<filename>)
│   └── install.php         one-time first-seller setup (repo only, never deployed)
├── uploads/          Legacy photo folder, no longer written to
└── MySQL             products, admin_users, orders, order_items
```

- The frontend fetches live products from `/api` at runtime. When the API
  is unreachable or has no products, customers see an "arriving soon"
  message — never sample products.
- "Choose by border" (Elephant / Peacock / Classic gold) is worked out from
  each saree's name and description in `lib/borders.ts`, so name new sarees
  after their border, e.g. "Red Saree with Gold Elephant Border".
- WhatsApp number, delivery/returns summaries and (still missing) address live
  in `lib/storeInfo.ts`; the full rules are in `app/delivery-and-returns/`.
- Seller auth is a PHP session (httponly + SameSite cookie, `password_hash`,
  CSRF token on every mutation, prepared statements everywhere).
- Product pages for sarees added after deployment work without a rebuild:
  Apache rewrites `/product/<slug>/` to an exported shell page that reads
  the slug from the URL (see `public/.htaccess`).

## Local development

```bash
npm install
npm run dev        # storefront + back office UI on http://localhost:3000
npm run build      # static export into out/
```

Without a reachable API the shop shows its empty state and the back office
shows an error message. To develop against the deployed API, set
`NEXT_PUBLIC_API_BASE=https://sareevibes.com/api` in `.env.local` and add
`http://localhost:3000` to `allowed_origins` in the server's
`sareevibes-config.php`. For a local PHP API, put the config in
`api/config.php` (git-ignored fallback).

## Deployment (GitHub Actions → deploy branch → Hostinger)

Hostinger's Git auto-deploy only *copies* files into `public_html/` — shared
hosting cannot run `next build`, and it cannot create the MySQL database or
the API config. So the build happens in GitHub Actions
(`.github/workflows/deploy.yml`):

```
push to main
  → GitHub Actions: npm ci && npm run build
  → assembles built frontend (out/) + api/ + uploads/.htaccess
  → force-pushes that ready-to-serve tree to the orphan `deploy` branch
  → Hostinger Git auto-deploy pulls the `deploy` branch into public_html/
```

The `deploy` branch root contains `index.html`, `.htaccess`, `_next/`,
`api/*.php` and `uploads/.htaccess` — no source code, no `node_modules`,
never any credentials, and never `api/install.php` (see step 5 below).

> **Warning: Hostinger's Git deploy deletes server-only files inside
> `public_html/`.** Every deploy syncs the branch, and anything not in it is
> removed. Never keep the config or photos inside `public_html/`.

Server-only files therefore live one level above it, where deploys don't
reach:

```
domains/sareevibes.com/
├── sareevibes-config.php    DB credentials (you create this)
├── sareevibes-uploads/      product photos (created on first upload)
└── public_html/             replaced by every deploy
```

Photos are served by `/api/image.php?f=<filename>`. Products saved with old
`/uploads/<filename>` paths are returned with the new URL automatically; if
such a file still exists in `public_html/uploads/`, move it to
`sareevibes-uploads/` before the next deploy deletes it.

### One-time Hostinger setup (needs the account owner's action)

1. **Point Git deploy at the `deploy` branch** — hPanel → Websites →
   sareevibes.com → Git: set the branch to `deploy` (not `main`; `main`
   contains source code, so deploying it puts source files in the site
   root instead of the built store).
2. **Create the database** — hPanel → Databases → MySQL Databases: create a
   database and user, and note the database name, username and password.
3. **Import the schema** — hPanel → Databases → phpMyAdmin → select the new
   database → Import → upload `api/schema.sql`.
4. **Configure the API** — in File Manager, copy
   `public_html/api/config.example.php` to the folder **above**
   `public_html`, rename it to `sareevibes-config.php` (full path:
   `domains/sareevibes.com/sareevibes-config.php`), and fill in the MySQL
   credentials from step 2. Do not put it inside `public_html`: the next
   deploy would delete it. Never commit it or paste the DB password into
   chat/email.
5. **Create the seller login** (first-time setup only) — deploys never
   include `api/install.php`, so upload it from this repo to
   `public_html/api/` in File Manager, open
   `https://sareevibes.com/api/install.php`, create the first seller
   account, then **delete the file from the server** immediately. Later
   deploys will not bring it back. (It also refuses to run once an admin
   exists.)
6. **Log in** at `https://sareevibes.com/admin/login` and add real sarees
   with photos, prices and stock. They appear in the shop instantly.

After that, updates are just: push to `main` → the site rebuilds and
redeploys automatically. No manual build or upload.

## Roadmap

- [x] Phase 1 — Next.js storefront, cart, seller back-office screens
- [x] Phase 2 — PHP/MySQL API, seller login, product CRUD + photo upload,
      static export for shared hosting
- [ ] Deploy: MySQL database + config + first seller account (steps above)
- [ ] Real products: photos, names, prices, stock; WhatsApp contact number
- [ ] Phase 3 — Razorpay checkout (UPI/cards) + COD, order management in
      the back office (orders tables already in the schema)
- [ ] Customer accounts, coupons, invoices, Instagram link, reviews

## Notes

- `index.html` in the repo root is the Phase 0 static page, superseded by
  the Next.js app; it can be deleted in the GitHub UI.
- There is no sample catalogue: the back office shows "Loading…" until the
  API answers, and an error message if it cannot be reached.
