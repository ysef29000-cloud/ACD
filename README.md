# ACD | Alt Ctrl Delete — Website

Agency website. Black and white, with the ACD red (`#BF000A`) used sparingly as an accent.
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
| Project artwork placeholder (cards, reels, stories) | `components/Art.tsx` |
| Photo / video slots (about background, Cairo grid, studio, team) | `components/Slot.tsx` + `lib/images.ts` |
| Page sections | `components/Site.tsx` |
| Travelling red cursor + the heading spots it parks in (`Dock` in Site.tsx) | `lib/motion.ts`, `components/Site.tsx` |
| All motion and interaction (intro, travelling cursor, pinned sections, circle reveal, keys, services ring, collage, stories viewer, growth chart, dot matrix, brief wizard, cursor) | `lib/motion.ts` |
| Colors, fonts, all styles | `app/globals.css` (tokens at the top) |
| Logos | `public/brand/` |
| SEO titles / descriptions | `lib/meta.ts` |

## Photos

Photo slots read their file from `public/img/<id>.(jpg|webp|png|mp4)` at build time and show a
placeholder that names the missing file until it exists. Ids, sizes and ready-to-use generation
prompts are in [`IMAGE-PROMPTS.md`](IMAGE-PROMPTS.md). The team photo must be a real one.

## Sample content — replace before launch

Every project in `lib/projects.ts` with `sample: true` is a **made-up placeholder**
(brand name, numbers and visuals) so the layout can be judged. The same goes for
the reels list, every client name except One Rose Clinic, and the "Kahwa House" growth
chart in Results (it is labelled "Sample data" on the page).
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
