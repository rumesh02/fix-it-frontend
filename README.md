# fix-it-frontend

Frontend for Fix-it, built with [Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
cp .env.example .env.local   # then edit values as needed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack) |
| `npm run build` | Production build                 |
| `npm start`     | Run the production build         |
| `npm run lint`  | Lint with ESLint                 |

## Design tokens

- **Font:** Plus Jakarta Sans (loaded with `next/font` in `src/app/layout.tsx`).
- **Colours:** a `brand` orange scale (`brand-50` … `brand-950`) defined in `src/app/globals.css`, with Tailwind's warm `stone` greys for text and surfaces. Use `bg-brand-600` for buttons with white text: it meets WCAG AA contrast. Use `brand-400`/`brand-500` for accents and for text on dark backgrounds.

## Project structure

```
src/
├── app/                # Routes only (App Router): layouts, pages, loading/error/not-found
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page (/)
│   ├── error.tsx       # Root error boundary
│   ├── not-found.tsx   # 404 page
│   └── globals.css     # Global styles + Tailwind
├── components/
│   ├── ui/             # Reusable, generic UI primitives (Button, Container, Accordion, Reveal…)
│   ├── layout/         # App chrome: SiteHeader, Logo, Footer…
│   ├── home/           # Sections used on the home page (HeroSection, ServicesSection, FaqSection…)
│   └── services/       # Service-related pieces reused across pages (ServiceCard…)
├── config/             # App configuration (site metadata, env access)
├── constants/          # Static values: route paths, enums, option lists
├── hooks/              # Custom React hooks (useXxx)
├── lib/                # Framework-agnostic helpers and utilities
├── services/           # API calls to the backend, grouped by resource
└── types/              # Shared TypeScript types and interfaces
public/                 # Static assets served from / (e.g. public/images/hero.jpg → /images/hero.jpg)
```

Conventions:

- Keep `src/app` focused on routing. Put shared code in the folders above and import it with the `@/` alias, e.g. `import { siteConfig } from "@/config/site"`.
- Code used by only one route can live next to that route in a private folder (e.g. `src/app/dashboard/_components/`), which Next.js won't treat as a route.
- Use route groups such as `(auth)` or `(dashboard)` to share a layout between routes without changing the URL.
- Wrap content in `<Reveal>` to fade it in on scroll. It respects the user's reduced-motion setting.
- Environment variables are read through `src/config/env.ts`. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.
