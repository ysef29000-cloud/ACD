import type { Metadata, Viewport } from "next";
import { contact } from "./content";

export const siteUrl = "https://acd-coral.vercel.app";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const copy = {
  en: {
    title: "ACD | Alt Ctrl Delete — We restart your marketing",
    description:
      "ACD is a full-service creative marketing agency in Cairo: strategy, reels, design, photography, paid ads and reporting under one roof.",
  },
  ar: {
    title: "ACD | Alt Ctrl Delete — نمنح تسويقك Restart",
    description:
      "ACD وكالة تسويق إبداعي متكاملة في القاهرة: استراتيجية ومحتوى وريلز وتصميم وتصوير وإعلانات ومواقع إلكترونية، تحت سقف واحد.",
  },
};

export function metaFor(lang: "en" | "ar"): Metadata {
  const en = lang === "en";
  const { title, description } = copy[lang];
  const url = en ? "/" : "/ar";
  const image = { url: "/og.png", width: 1200, height: 630, alt: "ACD | Alt Ctrl Delete — RESTART" };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: "ACD | Alt Ctrl Delete",
    keywords: en
      ? ["marketing agency Cairo", "creative agency Egypt", "social media marketing", "reels production", "paid ads", "branding", "content creation"]
      : ["وكالة تسويق القاهرة", "وكالة إبداعية مصر", "سوشيال ميديا", "إنتاج ريلز", "إعلانات ممولة", "براندنج", "صناعة محتوى"],
    alternates: { canonical: url, languages: { en: "/", ar: "/ar", "x-default": "/" } },
    icons: { icon: "/brand/acd-mark.png", apple: "/brand/acd-mark.png" },
    openGraph: {
      siteName: "ACD | Alt Ctrl Delete",
      title,
      description,
      url,
      locale: en ? "en_US" : "ar_EG",
      alternateLocale: en ? ["ar_EG"] : ["en_US"],
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    robots: { index: true, follow: true },
  };
}

/** schema.org data so search engines read ACD as a local marketing agency. */
export function jsonLd(lang: "en" | "ar") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#acd`,
    name: "ACD | Alt Ctrl Delete",
    alternateName: "Alt Ctrl Delete",
    description: copy[lang].description,
    url: siteUrl + (lang === "en" ? "/" : "/ar"),
    logo: `${siteUrl}/brand/acd-logo.png`,
    image: `${siteUrl}/og.png`,
    email: contact.email,
    telephone: contact.whatsappDisplay.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    areaServed: ["EG", "SA"],
    sameAs: [`https://instagram.com/${contact.instagram}`],
    inLanguage: lang,
  };
}
