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
│   ├── admin/upload.php    product photo upload → uploads/
│   └── install.php         one-time first-seller setup (delete after use)
├── uploads/          Product photos (script execution disabled)
└── MySQL             products, admin_users, orders, order_items
```

- The frontend fetches live products from `/api` at runtime and falls back
  to built-in sample products when the API is unreachable or empty, so the
  site always renders.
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

Without a reachable API the shop shows sample products and the back office
shows a preview. To develop against the deployed API, set
`NEXT_PUBLIC_API_BASE=https://sareevibes.com/api` in `.env.local` and add
`http://localhost:3000` to `allowed_origins` in the server's
`api/config.php`.

## Deployment to Hostinger (Business shared hosting)

One-time setup:

1. **Create the database** — hPanel → Databases → MySQL Databases: create a
   database and user, and note the database name, username and password.
2. **Import the schema** — hPanel → Databases → phpMyAdmin → select the new
   database → Import → upload `api/schema.sql`.
3. **Upload the site** — build locally (`npm run build`), then upload the
   *contents* of `out/` plus the `api/` and `uploads/` folders into
   `public_html/` for sareevibes.com (hPanel File Manager or FTP).
4. **Configure the API** — in File Manager, copy `api/config.example.php`
   to `api/config.php` and fill in the MySQL credentials from step 1.
   `config.php` is git-ignored; never commit it or paste the DB password
   into chat/email.
5. **Create the seller login** — open `https://sareevibes.com/api/install.php`,
   create the first seller account, then **delete `api/install.php`** from
   the server immediately. (It also refuses to run once an admin exists.)
6. **Log in** at `https://sareevibes.com/admin/login` and add real sarees
   with photos, prices and stock. They appear in the shop instantly.

Updates after that: rebuild (`npm run build`) and re-upload `out/` contents;
re-upload `api/` only when the PHP code changes. Uploaded photos and
`api/config.php` on the server are never overwritten by these steps.

### GitHub deploy note

Hostinger's Git deployment can pull this repo, but the frontend must be
built (`out/`) before it can be served — shared hosting cannot run
`next build` or a Node server. Until a build step is wired up (e.g. GitHub
Actions building `out/` and FTP-uploading it), deploy by uploading as above.

## Roadmap

- [x] Phase 1 — Next.js storefront, cart, seller back-office screens
- [x] Phase 2 — PHP/MySQL API, seller login, product CRUD + photo upload,
      static export for shared hosting
- [ ] Deploy: MySQL database + config + first seller account (steps above)
- [ ] Real products: photos, names, prices, stock; WhatsApp ordering number
- [ ] Phase 3 — Razorpay checkout (UPI/cards) + COD, order management in
      the back office (orders tables already in the schema)
- [ ] Customer accounts, coupons, invoices, Instagram link, reviews

## Notes

- `index.html` in the repo root is the Phase 0 static page, superseded by
  the Next.js app; it can be deleted in the GitHub UI.
- Sample products in `lib/products.ts` are placeholders with sample prices,
  shown only until real products are added through the back office.
