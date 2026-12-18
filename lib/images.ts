import fs from "node:fs";
import path from "node:path";

// Image slots used on the site. Drop a file with the same name into
// /public/img/ (jpg, png, webp or mp4) and it replaces the placeholder on
// the next build. Prompts for generating each one live in IMAGE-PROMPTS.md.

export type SlotId =
  | "about-bg"
  | "cairo-1"
  | "cairo-2"
  | "cairo-3"
  | "cairo-4"
  | "studio"
  | "team";

export const slots: Record<SlotId, { ratio: string; label: string }> = {
  "about-bg": { ratio: "16/9", label: "Black liquid satin" },
  "cairo-1": { ratio: "4/3", label: "Filming food in a café" },
  "cairo-2": { ratio: "3/4", label: "Cairo at night" },
  "cairo-3": { ratio: "3/4", label: "Creator shooting a reel" },
  "cairo-4": { ratio: "4/3", label: "Keyboard close-up" },
  studio: { ratio: "4/5", label: "Production set" },
  team: { ratio: "1968/1248", label: "Real team photo" },
};

const exts = ["mp4", "webp", "jpg", "jpeg", "png"];

// Runs at build time (server components only).
export function slotFile(id: SlotId): { src: string; video: boolean } | null {
  for (const ext of exts) {
    const file = path.join(process.cwd(), "public", "img", `${id}.${ext}`);
    if (fs.existsSync(file)) return { src: `/img/${id}.${ext}`, video: ext === "mp4" };
  }
  return null;
}
