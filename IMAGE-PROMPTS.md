# Image prompts — ACD website

The site is black and white, with red used sparingly as an accent. Every photo slot is shown in
black and white on the site (a grayscale filter is applied), so generate the images in black and white.

## Current files (temporary)

`about-bg`, `cairo-1..4` and `studio` in `public/img/` are Pinterest references graded to the site's
black-and-white mood (grayscale, soft contrast curve, vignette, film grain; brand signs blurred).
They show the look we want. Before launch, replace each with our own photo or a generated version
made from the same reference, because the originals belong to other people.

## Where the files go

Save each file as `public/img/<id>.jpg` using the id below (`.webp`, `.png` and `.jpeg` also work;
`about-bg` can also be an `.mp4`). Rebuild and the slot replaces its placeholder by itself.
No code change is needed. If a slot has no file, the site shows a grey placeholder with the file name.

| id | Where on the site | Ratio | Export size |
|---|---|---|---|
| `about-bg` | Full-screen background inside the black circle (01 — About) | 16:9 | 2560 × 1440 |
| `cairo-1` | "Made in Cairo" grid, top left | 4:3 | 1600 × 1200 |
| `cairo-2` | "Made in Cairo" grid, tall right | 3:4 | 1200 × 1600 |
| `cairo-3` | "Made in Cairo" grid, bottom left | 3:4 | 1200 × 1600 |
| `cairo-4` | "Made in Cairo" grid, bottom middle | 4:3 | 1600 × 1200 |
| `studio` | Next to "We don't just post" (05 — Stories) | 4:5 | 1200 × 1500 |
| `team` | Under the team section (07 — Team) | 16:10 | 1920 × 1200 |

**`team` must be a real photo of the real team, not a generated one.** Any picture that shows
real client work (One Rose Clinic and others) should also be the real content, not a generated one.

Midjourney: add the suffix shown under each prompt. ChatGPT / Gemini / Flux / Ideogram: use the
prompt as is and ask for the ratio in the table.

Add this negative prompt wherever the tool supports one:
`text, letters, logo, watermark, signage text, brand names, colour, sepia, cartoon, illustration, 3d render look, plastic skin, extra fingers, distorted hands`

---

## 1. `about-bg` — black liquid satin (the background inside the circle)

```
Extreme close-up of flowing black liquid satin fabric filling the entire frame, deep soft folds and
long diagonal ripples, glossy highlights sliding along the folds, mostly pure black with silver-grey
specular streaks, very low-key studio lighting from one side, abstract and minimal, no objects,
no people, no text, monochrome black and white, high contrast, subtle film grain, ultra sharp,
editorial luxury fashion campaign look, 16:9
```
Midjourney: `--ar 16:9 --style raw --v 7`

**Optional video version (`about-bg.mp4`)** — Runway / Kling / Veo / Sora:
```
Seamless loop, 8 seconds. Extreme close-up of black liquid satin fabric slowly rippling as if moved by
a slow underwater current, glossy silver highlights travelling along the folds, pure black background,
monochrome black and white, very slow calm motion, no camera movement, no objects, no text, 16:9.
```
Keep the video under ~6 MB (1920 × 1080, H.264, no sound).

---

## 2. `cairo-1` — filming food in a café

```
Black and white documentary photo inside a small modern Cairo café, a content creator holding a
smartphone on a small gimbal, filming a plate of food and an iced coffee on a marble table from above,
the phone screen glowing, shallow depth of field, the creator's hands and phone in focus, café
customers softly blurred in the background, natural window light, high contrast monochrome, fine
35mm film grain, candid behind-the-scenes feeling, no visible text or logos, 4:3
```
Midjourney: `--ar 4:3 --style raw --v 7`

---

## 3. `cairo-2` — Cairo at night

```
Black and white street photograph of downtown Cairo at night, Talaat Harb / Wust El Balad style
belle-époque buildings, busy street with motion-blurred cars and people, glowing shop lights and
street lamps, wet asphalt reflections, cinematic low-key lighting, high contrast monochrome, deep
blacks, fine film grain, vertical composition looking down the street, no readable signs, 3:4
```
Midjourney: `--ar 3:4 --style raw --v 7`

---

## 4. `cairo-3` — creator shooting a reel

```
Black and white behind-the-scenes photo of a young Egyptian content creator filming a vertical reel
of herself on a smartphone mounted on a small tripod with a ring light, on a Cairo rooftop at golden
hour with city rooftops and satellite dishes behind her, she is mid-gesture talking to the camera,
the phone screen showing the vertical frame, natural candid moment, high contrast monochrome, soft
film grain, shallow depth of field, modest modern streetwear, no text or logos, 3:4
```
Midjourney: `--ar 3:4 --style raw --v 7`

---

## 5. `cairo-4` — keyboard close-up (Ctrl / Alt / Delete)

```
Macro black and white photo of a matte black mechanical keyboard, close-up on three keys pressed
by fingers at the same time, Ctrl, Alt and Delete, dramatic side light grazing the keycaps, very
shallow depth of field, everything else falling into black, glossy highlights on the edges of the
keys, high contrast monochrome, minimal and graphic, subtle film grain, 4:3
```
Midjourney: `--ar 4:3 --style raw --v 7`

Image tools often misspell key labels. If the letters come out wrong, generate with blank keycaps
(change the prompt to "three blank keys") and we will keep it as it is.

---

## 6. `studio` — production set

```
Black and white wide photo of a small professional content production set in a Cairo studio, a
seamless white paper backdrop, two softboxes and a C-stand, a cinema camera on a tripod in the
foreground slightly out of focus, a crew member adjusting a light, cables on a concrete floor,
behind-the-scenes documentary feeling, high contrast monochrome, deep shadows, fine film grain,
no text or logos, vertical 4:5 composition
```
Midjourney: `--ar 4:5 --style raw --v 7`

---

## 7. `team` — real photo only

Do not generate this one. Shot list for a real photo:

- Everyone together in the office or on a Cairo rooftop, relaxed, not a stiff line-up.
- Wide 16:10 framing with space around people. It is shown in black and white, so any outfit works.
- Daylight from a window or open shade; avoid direct flash.
- Optional: one person holding a phone or camera so it reads as a production team.

---

## Optional: a hint of red

The slots are shown in black and white, so colour in the file is removed anyway.
If we later want one red detail to survive (for example a red coffee cup in `cairo-1`), tell me
which image and I will exclude that slot from the grayscale filter.
