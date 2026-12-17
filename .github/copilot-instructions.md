# REDO Construction & Real Estate Repository Instructions

## Project purpose

This repository contains an informational corporate website for REDO Construction & Real Estate Company.

Do not add or implement:

- Backend services or APIs
- Databases or persistence
- Authentication or authorization
- Dashboards or CMS functionality
- Form submission services
- Analytics or tracking without an explicit request

Do not fabricate company history, founding dates, certifications, awards, achievements, statistics, testimonials, completed projects, locations or contact details.

## Technology stack

Preserve the existing implementation and dependencies:

- Next.js 16.5.1
- React 19.3.1
- React DOM 19.3.1
- TypeScript 5.9.3
- Tailwind CSS 4.3.3
- App Router
- Root `app/` directory
- Existing `@/*` import alias
- Existing `lib/site.ts` company and service data

Do not introduce a second routing system, framework, CSS system or component library when existing code and dependencies are sufficient.

## Existing architecture

- Keep application routes in `app/`.
- Keep the root layout in `app/layout.tsx`.
- Keep global Tailwind and brand styles in `app/globals.css`.
- Keep reusable static company and service data in `lib/site.ts` unless a clearer existing location is identified.
- Reuse existing components and data before creating new abstractions.
- Use Server Components by default. Add `"use client"` only when browser interactivity requires it.
- Preserve Next.js metadata, `next/font`, App Router and static-rendering conventions.
- Use the existing package scripts and `package-lock.json`.

## Brand guidelines

Preserve and use the actual REDO logo and approved brand assets. Do not recreate or replace the real logo from text or a guessed design.

Use these established brand colors:

- Primary blue: `#087DD6`
- Dark navy: `#163E68`
- White: `#FFFFFF`
- Light background: `#F5F8FC`
- Main text: `#172B3A`
- Muted text: `#64748B`

Maintain a premium, modern, professional construction, architecture and real estate style.
Do not introduce an unrelated visual identity or new corporate claims.

## Business information

Use the company name:

`REDO CONSTRUCTION & REAL ESTATE COMPANY`

Preserve these ten services:

1. Painting Services
2. Carpentry Services
3. Design and Building
4. Estimating & BOQ
5. Landscape
6. Home Renovation
7. Home Maintenance
8. Construction
9. Real Estate & Construction Consulting
10. Decoration

Keep service data aligned with `lib/site.ts`. Do not add services or service promises that are not present in the approved data.

## Implementation workflow

Before every implementation task:

1. Inspect relevant source files, existing components, data, styles and assets.
2. Briefly explain the proposed changes.
3. Identify only the files that need modification.
4. Preserve useful existing code and architecture.

During implementation:

1. Modify only relevant files.
2. Follow the existing TypeScript, Tailwind and App Router conventions.
3. Reuse existing data and components wherever possible.
4. Avoid unnecessary dependencies and large unrelated rewrites.
5. Keep changes incremental and scoped.

After implementation:

1. Check responsive behavior for mobile, tablet and desktop layouts.
2. Preserve keyboard focus, semantic HTML, heading hierarchy and text contrast.
3. Use accessible labels and `alt` text for meaningful images.
4. Run the most targeted validation available.
5. Run TypeScript/build validation when appropriate.
6. Run linting and fix errors introduced by the changes.
7. Report exactly what changed and list any validation results.

## Assets and content

- Inspect `public/` and `app/` before replacing or adding assets.
- Preserve actual company logos and approved brand assets.
- Use Next.js `Image` for raster and supported optimized assets.
- Do not replace existing assets with guessed logos or fabricated placeholder imagery.
- Remove or replace default framework assets only when they are no longer relevant.

## Responsive and accessible UI

- Build mobile-first layouts.
- Test narrow mobile, tablet and desktop widths.
- Avoid fixed-width layouts that break on small screens.
- Keep navigation usable with a keyboard and small screens.
- Use semantic `header`, `main`, `nav`, `section`, `article` and `footer` elements where appropriate.
- Maintain visible focus states.
- Do not reduce text contrast to meet visual style preferences.

## SEO

- Preserve and improve static Next.js metadata.
- Use accurate page titles and descriptions derived from known company information.
- Keep headings meaningful and avoid duplicate top-level headings.
- Add Open Graph, canonical and structured data only when the required project URL or organization details are available.
- Do not invent URLs, locations, contact details or business claims.
