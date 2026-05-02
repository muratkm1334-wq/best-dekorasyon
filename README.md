# BEST Dekorasyon & İnşaat — Premium Construction Website

A high-end, multi-language, conversion-focused corporate website for a luxury construction & interior design brand, with a built-in admin panel.

## ✨ Features

- 🎨 **Ultra-premium dark UI** (black + gold metallic) — fully responsive, mobile-first
- 🌍 **4 languages**: Turkish (default), English, Russian, Arabic (RTL)
- 🏗 **5 pages**: Home, Services, Projects, About, Contact
- 📞 **CTAs**: Floating WhatsApp button, click-to-call, Get Quote popup
- 🖼 **Before / After** interactive slider on projects
- ⭐ **Testimonials**, animated stats, Google Maps embed
- 🔐 **Admin panel** at `/admin` (demo: `admin / admin123`):
  - Projects CRUD with image upload
  - Services CRUD
  - Testimonials CRUD
  - Editable site content (hero, contact info)
- 🎬 **Framer Motion** scroll/page animations
- 🔍 **SEO** meta tags & semantic HTML
- 📱 PWA-ready favicon (gold "B" mark)

---

## 🚀 Run locally

```bash
npm install
npm run dev          # development server
npm run build        # production build → /dist
npm run preview      # serve the built bundle
```

Open http://localhost:5173

> **Logo**: Place your logo at `public/logo.png` and replace the inline SVG inside `src/components/Logo.tsx` with `<img src="/logo.png" .../>`.

---

## 🔑 Admin Login

Visit `/admin`

```
Username: admin
Password: admin123
```

In this build, data is persisted to **localStorage** so the admin panel works fully offline / on a static host (Vercel, Netlify, GitHub Pages). The seed data and CRUD shape mirror the schema of the production Prisma + Neon setup below — making it trivial to swap in a real backend.

---

## 🧱 Project Structure

```
src/
├── App.tsx                 # Router + layout
├── i18n/
│   ├── I18nProvider.tsx    # Language context
│   └── translations.ts     # TR / EN / RU / AR strings
├── store/
│   └── dataStore.ts        # Mock backend (swap with /api fetches in production)
├── components/             # Logo, Navbar, Footer, QuoteModal, BeforeAfter, …
└── pages/                  # Home, Services, Projects, About, Contact, Admin
```

---

## 🗄️ Production Architecture (Next.js + Neon + Prisma + Cloudinary)

The codebase was designed to be ported to a Next.js full-stack deployment with:

- **Next.js (App Router)** — replace SPA routes with `/app` directory pages
- **PostgreSQL on Neon** — `DATABASE_URL` env var
- **Prisma ORM** — schema below
- **Cloudinary** — for project image uploads
- **JWT auth** — protect admin routes via middleware

### Prisma Schema (`prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  username  String   @unique
  password  String   // bcrypt hash
  role      String   @default("admin")
  createdAt DateTime @default(now())
}

model Project {
  id          String   @id @default(cuid())
  title       String
  category    String
  location    String
  year        String
  cover       String
  before      String
  after       String
  description String
  featured    Boolean  @default(false)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  translations Translation[]
}

model Service {
  id          String   @id @default(cuid())
  icon        String
  title       String
  description String
  order       Int      @default(0)
  translations Translation[]
}

model Testimonial {
  id        String  @id @default(cuid())
  name      String
  role      String
  text      String
  rating    Int     @default(5)
  approved  Boolean @default(true)
}

model SiteContent {
  id         String @id @default("site")
  heroTitle  String
  heroSub    String
  phone      String
  whatsapp   String
  email      String
  address    String
}

model Translation {
  id         String   @id @default(cuid())
  locale     String   // "en" | "ru" | "ar" | "tr"
  field      String   // e.g. "title", "description"
  value      String
  projectId  String?
  serviceId  String?
  Project    Project? @relation(fields: [projectId], references: [id], onDelete: Cascade)
  Service    Service? @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@unique([projectId, serviceId, locale, field])
}
```

### Environment Variables (`.env`)

```bash
# Neon Postgres
DATABASE_URL="postgresql://user:pass@ep-xxx.eu-central-1.aws.neon.tech/dbname?sslmode=require"

# Auth
JWT_SECRET="change-me-to-a-long-random-string"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud"
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="..."
```

### Suggested API Routes

```
POST   /api/auth/login         JWT login
POST   /api/auth/logout

GET    /api/projects           List
POST   /api/projects           Create  (admin)
PATCH  /api/projects/:id       Update  (admin)
DELETE /api/projects/:id       Delete  (admin)

GET    /api/services
POST   /api/services           (admin)
PATCH  /api/services/:id       (admin)
DELETE /api/services/:id       (admin)

GET    /api/testimonials
POST   /api/testimonials       (admin)
…

GET    /api/content
PATCH  /api/content            (admin)

POST   /api/upload             Cloudinary signed upload
```

### Migrating from this SPA to Next.js

Replace the calls inside `src/store/dataStore.ts`:

```ts
// Before (localStorage):
dataStore.setProjects(next);

// After (Next.js + Neon):
await fetch('/api/projects', { method: 'POST', body: JSON.stringify(payload) });
```

The component layer stays unchanged.

---

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Import to **Vercel**.
3. Add env vars: `DATABASE_URL`, `JWT_SECRET`, `CLOUDINARY_*`.
4. Run `npx prisma migrate deploy && npx prisma db seed` (in your Next.js app build hook).
5. Deploy. ✅

---

## 📝 License

© BEST Dekorasyon & İnşaat. All rights reserved.
