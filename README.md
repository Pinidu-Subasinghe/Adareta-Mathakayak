# Adareta Mathakayak — Live in Concert

Official concert website & secure Admin Control Panel built with **Next.js 16 (App Router)**, **Neon PostgreSQL**, **Drizzle ORM**, **Better Auth (RBAC)**, and **Cloudinary**.

## Features

- **Public Concert Website (`/`)**
  - Dynamic hero branding, featured event details, venue info & map links
  - Artist lineup with headliner highlights
  - Ticket tiers & LKR pricing (structured for upcoming payment gateway integration)
  - Photo gallery (Cloudinary CDN) & safe YouTube/Vimeo video embeds
- **Admin Control Panel (`/admin`)**
  - Manage **Events**, **Artist Lineup**, **Ticket Tiers** (with Online Book vs Physical Outlets vs At-Gate split quotas, Couple/VIP categories, and Refund policies), **Bookings & Gate Counter** (physical ticket serial handover & refunds), **Media Gallery**, and **Site Settings** with zero code changes
  - Signed server-side Cloudinary image uploads (API secret never exposed to browser)
  - Automatic cache revalidation so public site updates immediately
  - Immutable **Security Audit Logs** tracking admin actions

## Security Standards Implemented

- **Secrets & Environment Isolation**: `.env` is strictly gitignored; `src/lib/env.ts` uses `server-only` + Zod validation so secrets can never leak into client bundles.
- **Defense-in-Depth RBAC**: Protected at the proxy edge (`src/proxy.ts`), Server Layout (`requireAdminPage`), and every Server Action & API route (`requireAdminAction`). Open self-registration is disabled (`disableSignUp: true`), and `role` cannot be mass-assigned from client requests (`input: false`).
- **Hardened HTTP Security Headers**: Strict CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP/CORP`, `poweredByHeader: false`, and `Cache-Control: no-store` on `/admin` & `/api/admin`.
- **Injection & XSS Prevention**: Parameterized Drizzle ORM queries, strict Zod schemas, HTTPS-only URL enforcement, and strict YouTube/Vimeo embed URL allowlisting (`youtube-nocookie.com`).
- **Rate Limiting & Audit Trail**: Built-in Better Auth rate limiting, custom sliding-window rate limiting on admin endpoints/mutations, and DB-backed `audit_logs`.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure `.env`** (already created locally from `.env.example` with a secure random `BETTER_AUTH_SECRET`):
   - Paste your **Neon PostgreSQL** `DATABASE_URL` and `DIRECT_DATABASE_URL` from Neon Console.
   - Set a strong 12+ character `ADMIN_SEED_PASSWORD` and your `ADMIN_SEED_EMAIL`.
   - Add your **Cloudinary** `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.

3. **Push Drizzle schema to Neon & seed the initial Admin user**
   ```bash
   npm run db:push
   npm run seed:admin
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   - Public website: `http://localhost:3000`
   - Admin Control Panel: `http://localhost:3000/admin`
