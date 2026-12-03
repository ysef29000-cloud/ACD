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
| All text (EN + AR), services, contact info | `lib/content.ts` |
| Projects, reels, client names | `lib/projects.ts` |
| Image / video slot with designed placeholder | `components/Art.tsx` |
| Page sections | `components/Site.tsx` |
| Hero 3D liquid ring (WebGL) | `lib/shape.ts` |
| All motion and interaction (scroll, cursor, dot background, filters, reels, keys, counters, form) | `lib/motion.ts` |
| Colors, fonts, all styles | `app/globals.css` (tokens at the top) |
| Logos | `public/brand/` |
| SEO titles / descriptions | `lib/meta.ts` |

## Sample content — replace before launch

Every project in `lib/projects.ts` with `sample: true` is a **made-up placeholder**
(brand name, numbers and visuals) so the layout can be judged. The same goes for
the reels list and every client name except One Rose Clinic.
Replace or delete them before the site goes live.

## Adding real work

1. Put the file in `public/work/` (e.g. `public/work/kahwa-cover.jpg` or `.mp4`).
2. In `lib/projects.ts`, set `cover.image: "/work/kahwa-cover.jpg"` (or `cover.video`).
   Without an image the card shows the designed placeholder.
3. Set `sample: false`, fill the name, sector (EN + AR), category and year.
4. To show it as a big case study, add a `featured` block (objective, what we did,
   results, platforms). Leave `results` empty to show "Results coming soon".
5. Reels: add an entry to `reels` with `image` (cover) or `video`.
6. Client logos: add `logo: "/clients/name.svg"` to an entry in `clients`.
