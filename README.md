# Adareta Mathakayak — Live in Concert

Single-page concert showcase website with a simple, high-security **Admin Page Editor** built with **Next.js 16 (App Router)**, **Neon PostgreSQL**, **Drizzle ORM**, **Better Auth**, and **Cloudinary**.

Ticketing & payments are handled externally by **Tickets Ministry** — every ticket CTA and price card links directly to your Tickets Ministry event page.

## Features

- **Public Home Page (`/`)** — Section-based concert showcase:
  - Hero Section (Banner, Title, Tagline, Tickets Ministry CTA)
  - Live Countdown Timer + Date, Showtime & Gates Open
  - Artist Lineup (Headliners + Performers)
  - Ticket Prices (LKR categories linking directly to Tickets Ministry)
  - Venue Location (Address, Parking Notes, Google Maps Link + Teaser Video)
  - Photo & Video Gallery (Cloudinary + YouTube/Vimeo)
  - Contact & Social Links
- **Simplified Admin Control Panel (`/admin`)** — Edit everything with zero code:
  - **Home Page Sections** (`/admin`)
  - **Ticket Prices** (`/admin/tickets`)
  - **Artist Lineup** (`/admin/artists`)
  - **Gallery** (`/admin/media`)

## Security Standards

- `.env` strictly gitignored + `server-only` Zod validation
- 3-layer Defense-in-Depth RBAC (`src/proxy.ts` + Server Layout + Server Actions)
- Better Auth with disabled open signup, 12+ char passwords, HttpOnly cookies, and rate limiting
- Hardened HTTP headers (CSP, HSTS, `X-Frame-Options: DENY`, `Cache-Control: no-store` on `/admin`)
- Signed server-side Cloudinary uploads & strict YouTube/Vimeo embed allowlist
- Admin activity audit logging (`audit_logs`)

## Commands

```powershell
npm run db:push
npm run seed:admin
npm run dev
```
