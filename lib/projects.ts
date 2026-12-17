// Projects, reels and clients shown on the site.
//
// Every entry with `sample: true` is an EMPTY slot (no name, no numbers)
// that shows a "coming soon" card until real work is added. To add work,
// put the file in /public/work/ and set `image` or `video` on `cover`.

export type L = { en: string; ar: string };

export type Category = "social" | "reels" | "branding" | "ads" | "photo";

export const categories: { key: Category | "all"; label: L }[] = [
  { key: "all", label: { en: "All", ar: "الكل" } },
  { key: "social", label: { en: "Social Media", ar: "سوشيال ميديا" } },
  { key: "reels", label: { en: "Reels", ar: "ريلز" } },
  { key: "branding", label: { en: "Branding", ar: "هوية تجارية" } },
  { key: "ads", label: { en: "Paid Ads", ar: "إعلانات" } },
  { key: "photo", label: { en: "Photography", ar: "تصوير" } },
];

export type Media = {
  kind: "reel" | "post" | "brand" | "ad" | "photo";
  ratio: "9/16" | "4/5" | "1/1" | "16/10";
  image?: string;
  video?: string;
  views?: string;
};

export type Featured = {
  visual: "phone" | "brand" | "ads";
  objective: L;
  did: L[];
  results: { value: string; label: L }[];
  platforms: string[];
  palette?: string[];
};

export type Project = {
  slug: string;
  name: string;
  logo?: string; // black on white mark for the stories bubbles
  sector: L;
  category: Category;
  year: string;
  status?: L;
  sample: boolean;
  tone: 0 | 1 | 2 | 3; // placeholder art colour: red, ink, light, pink
  cover: Media;
  featured?: Featured;
};

const sampleLabel: L = { en: "Coming soon", ar: "قريبًا" };
export const sampleStatus = sampleLabel;

export const projects: Project[] = [
  {
    slug: "one-rose-clinic",
    name: "One Rose Clinic",
    logo: "/clients/mark/one-rose.png",
    sector: { en: "Healthcare & Beauty", ar: "رعاية صحية وتجميل" },
    category: "social",
    year: "2026",
    status: { en: "In progress", ar: "قيد التنفيذ" },
    sample: false,
    tone: 0,
    cover: { kind: "reel", ratio: "9/16", video: "/work/one-rose-clinic.mp4", image: "/work/one-rose-clinic.jpg" },
    featured: {
      visual: "phone",
      objective: {
        en: "Build the clinic's social presence from day one and turn followers into booked appointments.",
        ar: "بناء حضور العيادة على السوشيال ميديا منذ اليوم الأول، وتحويل المتابعين إلى حجوزات.",
      },
      did: [
        { en: "Account management on 3 platforms", ar: "إدارة ٣ منصات" },
        { en: "10 reels a month", ar: "١٠ ريلز شهريًا" },
        { en: "Unlimited design", ar: "تصميمات غير محدودة" },
        { en: "Photography & UGC", ar: "تصوير وUGC" },
        { en: "Paid ads", ar: "إعلانات ممولة" },
        { en: "Daily moderation", ar: "إدارة تفاعل يومية" },
      ],
      results: [],
      platforms: ["Instagram", "Facebook", "TikTok"],
    },
  },
  {
    slug: "egoir",
    name: "EGOIR",
    logo: "/clients/mark/egoir.png",
    sector: { en: "Fashion", ar: "أزياء" },
    category: "reels",
    year: "",
    sample: false,
    tone: 1,
    cover: { kind: "reel", ratio: "9/16", video: "/work/egoir-lookbook.mp4", image: "/work/egoir-lookbook.jpg" },
    featured: {
      visual: "brand",
      objective: {
        en: "Take EGOIR from the first idea all the way to a live brand: content, website and ads, all by one team.",
        ar: "رافقنا EGOIR من الفكرة الأولى حتى علامة حاضرة في السوق: محتوى وموقع إلكتروني وإعلانات، بفريق واحد.",
      },
      did: [
        { en: "Idea & creative direction", ar: "الفكرة والإدارة الإبداعية" },
        { en: "Content & reels", ar: "محتوى وريلز" },
        { en: "Shooting & editing", ar: "تصوير ومونتاج" },
        { en: "Website", ar: "موقع إلكتروني" },
        { en: "Paid ads", ar: "إعلانات ممولة" },
      ],
      results: [],
      platforms: [],
    },
  },
  {
    slug: "bgt-auto",
    name: "BGT Auto",
    logo: "/clients/mark/bgt-auto.png",
    sector: { en: "Automotive", ar: "سيارات" },
    category: "reels",
    year: "",
    status: { en: "Shooting & editing", ar: "تصوير ومونتاج" },
    sample: false,
    tone: 1,
    cover: { kind: "reel", ratio: "9/16", video: "/work/bgt-vw-launch.mp4", image: "/work/bgt-vw-launch.jpg" },
  },
  {
    slug: "othaim",
    name: "Othaim",
    logo: "/clients/mark/othaim.png",
    sector: { en: "Retail", ar: "تجزئة" },
    category: "reels",
    year: "",
    status: { en: "Shooting & editing", ar: "تصوير ومونتاج" },
    sample: false,
    tone: 0,
    cover: { kind: "reel", ratio: "9/16", video: "/work/othaim-ramadan.mp4", image: "/work/othaim-ramadan.jpg" },
  },
  {
    slug: "riseup-tiktok",
    name: "RiseUp × TikTok",
    logo: "/clients/mark/riseup.png",
    sector: { en: "Events", ar: "فعاليات" },
    category: "reels",
    year: "",
    status: { en: "Shooting & editing", ar: "تصوير ومونتاج" },
    sample: false,
    tone: 1,
    cover: { kind: "reel", ratio: "9/16", video: "/work/riseup-tiktok.mp4", image: "/work/riseup-tiktok.jpg" },
  },
  {
    slug: "restart-village",
    name: "Restart Villas",
    logo: "/clients/mark/restart-villas.png",
    sector: { en: "Hospitality", ar: "ضيافة وسياحة" },
    category: "reels",
    year: "",
    status: { en: "Shooting & editing", ar: "تصوير ومونتاج" },
    sample: false,
    tone: 2,
    cover: { kind: "reel", ratio: "9/16", video: "/work/restart-village.mp4", image: "/work/restart-village.jpg" },
  },
  {
    slug: "one-rose-loyalty",
    name: "One Rose Clinic",
    sector: { en: "Loyalty card campaign", ar: "حملة بطاقة الولاء" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 3,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/one-rose-loyalty.jpg" },
  },
  {
    slug: "reserved-seating",
    name: "Reserved Seating",
    sector: { en: "Burger concept", ar: "كونسبت برجر" },
    category: "social",
    year: "",
    status: { en: "Concept", ar: "كونسبت" },
    sample: false,
    tone: 0,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/reserved-seating.jpg" },
  },
  {
    slug: "one-rose-search",
    name: "One Rose Clinic",
    sector: { en: "Botox campaign", ar: "حملة بوتوكس" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/one-rose-search.jpg" },
  },
  {
    slug: "the-edge",
    name: "The Edge",
    sector: { en: "Editorial concept", ar: "كونسبت إديتوريال" },
    category: "social",
    year: "",
    status: { en: "Concept", ar: "كونسبت" },
    sample: false,
    tone: 1,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/the-edge.jpg" },
  },
  {
    slug: "coffee-time",
    name: "Coffee Time",
    sector: { en: "Café concept", ar: "كونسبت كافيه" },
    category: "social",
    year: "",
    status: { en: "Concept", ar: "كونسبت" },
    sample: false,
    tone: 1,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/coffee-time.jpg" },
  },
  {
    slug: "limousine",
    name: "Limousine",
    sector: { en: "Car rental", ar: "تأجير سيارات" },
    category: "social",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/limousine.jpg" },
  },
  {
    slug: "super-clean",
    name: "Super Clean",
    sector: { en: "Cleaning services", ar: "خدمات تنظيف" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/super-clean.jpg" },
  },
  {
    slug: "mor-cosmetics",
    name: "MOR Cosmetics",
    sector: { en: "Beauty & fragrance", ar: "تجميل وعطور" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 1,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/mor-cosmetics.jpg" },
  },
  {
    slug: "rivada",
    name: "Rivada × ALSA'A Plaza",
    sector: { en: "Real estate", ar: "عقارات" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 3,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/rivada.jpg" },
  },
  {
    slug: "ortho-clinic",
    name: "Orthodontics Clinic",
    sector: { en: "Dental care", ar: "عيادة أسنان" },
    category: "social",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة حتى التسليم" },
    sample: false,
    tone: 0,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/ortho-clinic.jpg" },
  },
];

export const usedCategories = categories.filter(
  (c) => c.key === "all" || projects.some((p) => p.category === c.key)
);

// Work grid order: videos and designs take turns so neither bunches up in
// one column of the masonry grid.
export const mixedProjects = (() => {
  const vids = projects.filter((p) => p.cover.video);
  const rest = projects.filter((p) => !p.cover.video);
  const out: Project[] = [];
  for (let i = 0; i < Math.max(vids.length, rest.length); i++) {
    if (vids[i]) out.push(vids[i]);
    if (rest[i]) out.push(rest[i]);
  }
  return out;
})();

// Real reels made by the ACD team. Files live in /public/work/
// (540x960 MP4 + a JPG cover). Order: strongest edits first.
export type ReelItem = { client: string; title: L; video: string; image: string };
export const reels: ReelItem[] = [
  { client: "BGT Auto", title: { en: "Volkswagen launch night", ar: "ليلة إطلاق فولكس فاجن" }, video: "/work/bgt-vw-launch.mp4", image: "/work/bgt-vw-launch.jpg" },
  { client: "BGT Auto", title: { en: "Showroom opening", ar: "افتتاح المعرض" }, video: "/work/bgt-showroom.mp4", image: "/work/bgt-showroom.jpg" },
  { client: "One Rose Clinic", title: { en: "Inside the clinic", ar: "داخل العيادة" }, video: "/work/one-rose-clinic.mp4", image: "/work/one-rose-clinic.jpg" },
  { client: "EGOIR", title: { en: "The call", ar: "المكالمة" }, video: "/work/egoir-call.mp4", image: "/work/egoir-call.jpg" },
  { client: "Othaim", title: { en: "Ramadan ready", ar: "استعدادًا لرمضان" }, video: "/work/othaim-ramadan.mp4", image: "/work/othaim-ramadan.jpg" },
  { client: "RiseUp × TikTok", title: { en: "Event coverage", ar: "تغطية الفعالية" }, video: "/work/riseup-tiktok.mp4", image: "/work/riseup-tiktok.jpg" },
  { client: "Restart Villas", title: { en: "Meet the GM", ar: "لقاء مع المدير العام" }, video: "/work/restart-village.mp4", image: "/work/restart-village.jpg" },
  { client: "EGOIR", title: { en: "Lookbook", ar: "لوك بوك" }, video: "/work/egoir-lookbook.mp4", image: "/work/egoir-lookbook.jpg" },
  { client: "Jeddah City", title: { en: "Project explainer", ar: "تعريف بالمشروع" }, video: "/work/jeddah-city.mp4", image: "/work/jeddah-city.jpg" },
];

// Clients. `logo` (black on white, 600x600) shows in the logo strip;
// every name orbits the footer logo.
export const clients: { name: string; logo?: string; h?: number; style: 0 | 1 | 2 | 3 }[] = [
  { name: "Mastercard", logo: "/clients/mark/mastercard.png", h: 20, style: 3 },
  { name: "TikTok", logo: "/clients/mark/tiktok.png", h: 34, style: 2 },
  { name: "Madinet Masr", logo: "/clients/mark/madinet-masr.png", h: 63, style: 0 },
  { name: "Elsewedy Electric", logo: "/clients/mark/elsewedy.png", h: 45, style: 2 },
  { name: "FOGG", logo: "/clients/mark/fogg.png", h: 49, style: 0 },
  { name: "RiseUp Summit", logo: "/clients/mark/riseup-summit.png", h: 48, style: 1 },
  { name: "BGT Auto", logo: "/clients/mark/bgt-auto.png", h: 52, style: 2 },
  { name: "Othaim", logo: "/clients/mark/othaim.png", h: 58, style: 3 },
  { name: "One Rose Clinic", logo: "/clients/mark/one-rose.png", h: 59, style: 0 },
  { name: "EGOIR", logo: "/clients/mark/egoir.png", h: 29, style: 1 },
  { name: "Restart Villas", logo: "/clients/mark/restart-villas.png", h: 64, style: 1 },
  { name: "Physics Academy", logo: "/clients/mark/physics-academy.png", h: 60, style: 0 },
  { name: "AYA Cosmetics", logo: "/clients/mark/aya-cosmetics.png", h: 58, style: 1 },
  { name: "G Mobile", logo: "/clients/mark/g-mobile.png", h: 47, style: 2 },
  { name: "Larovié", logo: "/clients/mark/larovie.png", h: 64, style: 3 },
  { name: "MOR Cosmetics", style: 0 },
  { name: "Rivada", style: 1 },
  { name: "Super Clean", style: 3 },
  { name: "Limousine", style: 3 },
];

// Name to show: empty slots read "Coming soon".
export const nameOf = (p: Project, lang: "en" | "ar") => p.name || sampleLabel[lang];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
