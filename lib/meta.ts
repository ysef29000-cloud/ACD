import type { Metadata, Viewport } from "next";

export const siteUrl = "https://acd-coral.vercel.app";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export function metaFor(lang: "en" | "ar"): Metadata {
  const en = lang === "en";
  return {
    metadataBase: new URL(siteUrl),
    title: en
      ? "ACD | Alt Ctrl Delete — We restart your marketing"
      : "ACD | Alt Ctrl Delete — بنعمل Restart للتسويق بتاعك",
    description: en
      ? "ACD is a full-service creative marketing agency in Cairo: strategy, reels, design, photography, paid ads and reporting under one roof."
      : "ACD وكالة تسويق إبداعي متكاملة في القاهرة: استراتيجية وريلز وتصميم وتصوير وإعلانات وتقارير تحت سقف واحد.",
    alternates: { canonical: en ? "/" : "/ar", languages: { en: "/", ar: "/ar" } },
    icons: { icon: "/brand/acd-mark.png" },
    openGraph: { siteName: "ACD | Alt Ctrl Delete", locale: en ? "en_US" : "ar_EG", type: "website" },
  };
}
