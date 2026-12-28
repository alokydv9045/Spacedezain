# Space Dezain

Web platform for **Space Dezain** (`www.spacedezain.com`) — a turnkey interior design, civil construction, and custom manufacturing firm based in Rudrapur, Uttarakhand, with an in-house manufacturing plant in Bareilly, Uttar Pradesh.

## Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 with custom Plum/Gold design tokens (`Poppins` & `Roboto Slab` via `next/font`)
- **UI & Motion:** Radix UI, Lucide React, Motion, Lenis smooth scroll
- **Backend & Storage:** Next.js Route Handlers, PostgreSQL (`pg`), Zod validation, Nodemailer notifications
- **Deployment:** AWS Amplify (flat-rate hosting with static caching and optimized media)

## Features

- Public showcase for 11 turnkey services, 9 product & material categories, direct China imports, manufacturing plant, projects, and gallery
- Lead & consultation capture with quote drawer, product enquiry modal, floor plan uploads, and admin portal (`/admin`)
- Built-in SEO metadata, OpenGraph image generation, sitemap, `robots.txt`, and JSON-LD structured data

## Local Development

1. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Configure `DATABASE_URL`, admin credentials, and SMTP settings as documented in `.env.example`.

2. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:3000`.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Create production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript type checking
