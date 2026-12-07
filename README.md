# Eliette Company Limited — Corporate Website & Executive CMS

**Tagline:** *Quality, Comfort, Integrity Every Time.*

Enterprise multi-page corporate website, multi-division lead generation engine, editorial blog CMS, and role-based administrative dashboard for **Eliette Company Limited**.

---

## 1. Architecture & Technology Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (Strict Mode)
- **Design System:** Tailwind CSS v4 (`Deep Navy #071324 / #0B1D36`, `Metallic Gold #C5A059`, `Warm Ivory #FAF7F0`, `White #FFFFFF`), `Cormorant Garamond` editorial serif + `Plus Jakarta Sans` UI sans-serif
- **Database & ORM:** Drizzle ORM + LibSQL / SQLite (`@libsql/client`) — zero native C++ build friction locally (`file:./data/eliette.db`) and seamless cloud portability to Turso (`libsql://...`) or PostgreSQL
- **Authentication & RBAC:** `bcryptjs` (cost 12) password hashing, SHA-256 hashed server-side sessions in `sessions`, HTTP-only signed JWT session cookies (`jose`), and 4-tier Role-Based Access Control (`SUPER_ADMIN`, `SALES_MANAGER`, `CONTENT_EDITOR`, `ANALYST`)
- **Security Controls:** Strict HTTP security headers (CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`), Zod server-side input validation, hidden honeypot + sliding-window IP rate limiting, XSS-safe Markdown rendering, and immutable administrative audit logging

---

## 2. Public Pages & Routes

1. `/` — **Home**
2. `/about` — **About Us**
3. `/divisions` — **Our Business Divisions**
4. `/divisions/automobile` — **Automobile Services** (with embedded Automobile Sourcing Form)
5. `/divisions/consultancy` — **Consultancy Services** (with embedded Consultancy Enquiry Form)
6. `/divisions/solar-energy` — **Solar Energy Solutions** (with future panel distribution roadmap & embedded Solar Enquiry Form)
7. `/divisions/import-export` — **Import and Export** (with embedded Trade & Procurement Form)
8. `/projects` & `/projects/[slug]` — **Projects and Case Studies**
9. `/blog` & `/blog/[slug]` — **Blog and Insights** (categories, keyword search, author cards, related articles, Schema.org `Article` JSON-LD)
10. `/contact` — **Contact Us** (unified 5-desk enquiry hub)
11. `/careers` & `/careers/[slug]` — **Careers**
12. `/privacy-policy` — **Privacy Policy**
13. `/terms-and-conditions` — **Terms and Conditions**
14. `/sitemap.xml` & `/robots.txt` — **Dynamic Technical SEO Routes**

---

## 3. Protected Administrative Portal (`/admin`)

- `/admin/login` — Secure rate-limited authentication
- `/admin` — Executive Overview, First-Party Analytics & Audit Feed
- `/admin/enquiries` — Multi-Division Enquiries Inbox & Status Triage
- `/admin/leads` — Customer Leads CRM Pipeline
- `/admin/blog` — Editorial CMS & SEO Metadata Publisher
- `/admin/content` — Centralized Corporate Details & Placeholder Manager
- `/admin/divisions` — Business Divisions Configuration (`SUPER_ADMIN`)
- `/admin/settings` — Staff User Provisioning, RBAC & Security Audit Trail (`SUPER_ADMIN`)

---

## 4. Local Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment secrets (never committed to Git):**
   Copy `.env.example` to `.env.local` and populate secure values, or generate local credentials automatically:
   ```bash
   node scripts/init-env.mjs
   ```

3. **Initialize & seed the database:**
   ```bash
   npm run db:seed
   ```
   *(Note: The application also auto-initializes tables and baseline seed records on startup if the database is empty.)*

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` (Public Site) or `http://localhost:3000/admin` (Executive Portal).

5. **Production build verification:**
   ```bash
   npm run typecheck
   npm run build
   npm run start
   ```

---

## 5. External Production Configuration Checklist

- Replace `[Placeholder: ...]` corporate fields (CAC RC Number, Registered Address, Official Phone, Official Email, Leadership Profiles) directly inside `/admin/content`.
- Set `NEXT_PUBLIC_SITE_URL` to the production corporate domain (e.g., `https://www.eliette.com`).
- Point `DATABASE_URL` and `DATABASE_AUTH_TOKEN` to managed production LibSQL/Turso or PostgreSQL storage.
- Optionally configure `EMAIL_WEBHOOK_URL` and `EMAIL_API_KEY` to enable real-time outbound email alerts alongside database persistence.
