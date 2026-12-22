# REDO Construction & Real Estate Company

Corporate website for **REDO Construction & Real Estate Company**, built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Content & branding

- Company data, services, and navigation: `lib/site.ts`
- Logo: `public/redo-logo.jpg`
- Photography: `public/images/`
- Set production URL for SEO: `NEXT_PUBLIC_SITE_URL=https://your-domain.com`

## Pages

- `/` — Home
- `/about` — About Us
- `/services` — Services overview
- `/services/[slug]` — Service detail (10 routes)
- `/contact` — Contact form (client validation; delivery not wired)

Contact form does not send email until backend or email integration is configured.# construction-service
