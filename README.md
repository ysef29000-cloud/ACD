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

### Brief form → Gmail

The contact brief posts to `app/api/brief/route.ts`, which emails it through Gmail. Set these in
Vercel (Project → Settings → Environment Variables), then redeploy:

| Variable | Value |
|---|---|
| `GMAIL_USER` | the Gmail address that sends the brief (and receives it, unless `BRIEF_TO` is set) |
| `GMAIL_APP_PASSWORD` | a Google App password for that account (myaccount.google.com/apppasswords; needs 2-Step Verification) |
| `BRIEF_TO` | optional: where briefs land, comma-separated for several |

Without them the form shows its error line with a WhatsApp link.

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

## Real work and empty slots

- **Reels** (`reels` in `lib/projects.ts`) are real ACD videos, stored in `public/work/` as
  540×960 MP4 with a JPG cover. They play while on screen; the speaker button turns sound on.
- **Projects** marked `sample: true` are empty slots: no name, no numbers, shown as "Coming soon".
  Fill them in as real work comes in (see below).
- **Clients** are the real brands from the reels.
- **Growth story** in Results is an empty "Coming soon" box until a client's numbers are ready.

## Adding real work

1. Put the file in `public/work/` (e.g. `public/work/kahwa-cover.jpg` or `.mp4`).
2. In `lib/projects.ts`, set `cover.image: "/work/kahwa-cover.jpg"` (or `cover.video`).
   Without an image the card shows the designed placeholder.
3. Set `sample: false`, fill the name, sector (EN + AR), category and year.
4. To show it as a big case study, add a `featured` block (objective, what we did,
   results, platforms). Leave `results` empty to show "Results coming soon".
5. Reels: add an entry to `reels` with `image` (cover) or `video`.
6. Client logos: add `logo: "/clients/name.svg"` to an entry in `clients`.
