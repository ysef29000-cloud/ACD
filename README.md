# ACD | Alt Ctrl Delete — Website

Agency website. Light theme in ACD brand colors (red `#BF000A`, ink `#241F21`, white).
English is primary (`/`), Arabic is secondary (`/ar`, RTL).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Deploys on Vercel as a standard Next.js app.

## Where things live

| What | File |
|---|---|
| All text (EN + AR), services, case studies, contact info | `lib/content.ts` |
| Page sections | `components/Site.tsx` |
| Hero 3D red shape (WebGL) | `lib/ribbon.ts` |
| All motion and interaction (scroll, cursor, marquee speed, keys, counters, form) | `lib/motion.ts` |
| Colors, fonts, all styles | `app/globals.css` (tokens at the top) |
| Logos | `public/brand/` |
| SEO titles / descriptions | `lib/meta.ts` |

## Adding work

Add an entry to `work.cases` in **both** `en` and `ar` inside `lib/content.ts`.
Fill `results` with real numbers when they exist; while empty the card shows "Results coming soon".
