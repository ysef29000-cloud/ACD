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
  { key: "branding", label: { en: "Branding", ar: "براندينج" } },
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
    sector: { en: "Healthcare & Beauty", ar: "رعاية صحية وتجميل" },
    category: "social",
    year: "2026",
    status: { en: "In progress", ar: "شغالين عليه" },
    sample: false,
    tone: 0,
    cover: { kind: "reel", ratio: "9/16", video: "/work/one-rose-clinic.mp4", image: "/work/one-rose-clinic.jpg" },
    featured: {
      visual: "phone",
      objective: {
        en: "Build the clinic's social presence from day one and turn followers into booked appointments.",
        ar: "بناء حضور العيادة على السوشيال ميديا من أول يوم، وتحويل المتابعين لحجوزات.",
      },
      did: [
        { en: "Account management on 3 platforms", ar: "إدارة ٣ منصات" },
        { en: "10 reels a month", ar: "١٠ ريلز في الشهر" },
        { en: "Unlimited design", ar: "تصميمات غير محدودة" },
        { en: "Photography & UGC", ar: "تصوير وUGC" },
        { en: "Paid ads", ar: "إعلانات ممولة" },
        { en: "Daily moderation", ar: "موديريشن يومي" },
      ],
      results: [],
      platforms: ["Instagram", "Facebook", "TikTok"],
    },
  },
  {
    slug: "egoir",
    name: "EGOIR",
    sector: { en: "Fashion", ar: "فاشون" },
    category: "reels",
    year: "",
    sample: false,
    tone: 1,
    cover: { kind: "reel", ratio: "9/16", video: "/work/egoir-lookbook.mp4", image: "/work/egoir-lookbook.jpg" },
    featured: {
      visual: "brand",
      objective: {
        en: "Take EGOIR from the first idea all the way to a live brand: content, website and ads, all by one team.",
        ar: "ناخد EGOIR من أول فكرة لحد براند شغّال: محتوى وويب سايت وإعلانات، كله مع تيم واحد.",
      },
      did: [
        { en: "Idea & creative direction", ar: "الفكرة والـ creative direction" },
        { en: "Content & reels", ar: "محتوى وريلز" },
        { en: "Shooting & editing", ar: "تصوير ومونتاج" },
        { en: "Website", ar: "ويب سايت" },
        { en: "Paid ads", ar: "إعلانات ممولة" },
      ],
      results: [],
      platforms: [],
    },
  },
  {
    slug: "bgt-auto",
    name: "BGT Auto",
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
    sector: { en: "Events", ar: "إيفنتات" },
    category: "reels",
    year: "",
    status: { en: "Shooting & editing", ar: "تصوير ومونتاج" },
    sample: false,
    tone: 1,
    cover: { kind: "reel", ratio: "9/16", video: "/work/riseup-tiktok.mp4", image: "/work/riseup-tiktok.jpg" },
  },
  {
    slug: "restart-village",
    name: "Restart Village",
    sector: { en: "Hospitality", ar: "ضيافة وسياحة" },
    category: "reels",
    year: "",
    status: { en: "Shooting & editing", ar: "تصوير ومونتاج" },
    sample: false,
    tone: 2,
    cover: { kind: "reel", ratio: "9/16", video: "/work/restart-village.mp4", image: "/work/restart-village.jpg" },
  },
  {
    slug: "elak",
    name: "ELAK",
    sector: { en: "Restaurants", ar: "مطاعم" },
    category: "social",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 0,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/elak.jpg" },
  },
  {
    slug: "limousine",
    name: "Limousine",
    sector: { en: "Car rental", ar: "تأجير سيارات" },
    category: "social",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/limousine.jpg" },
  },
  {
    slug: "y-store",
    name: "Y-Store",
    sector: { en: "Electronics", ar: "إلكترونيات" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/y-store.jpg" },
  },
  {
    slug: "vortex",
    name: "Vortex Medical",
    sector: { en: "Home healthcare", ar: "رعاية صحية منزلية" },
    category: "social",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/vortex.jpg" },
  },
  {
    slug: "original-events",
    name: "Original Events",
    sector: { en: "Events", ar: "إيفنتات" },
    category: "social",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 1,
    cover: { kind: "post", ratio: "4/5", image: "/work/design/original-events.jpg" },
  },
  {
    slug: "super-clean",
    name: "Super Clean",
    sector: { en: "Cleaning services", ar: "خدمات تنظيف" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 2,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/super-clean.jpg" },
  },
  {
    slug: "sayad-auto",
    name: "Sayad Auto",
    sector: { en: "Automotive", ar: "سيارات" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 1,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/sayad-auto.jpg" },
  },
  {
    slug: "kamal-wahba",
    name: "Kamal Wahba Salon",
    sector: { en: "Men's grooming", ar: "صالون رجالي" },
    category: "ads",
    year: "",
    status: { en: "Idea to delivery", ar: "من الفكرة للتسليم" },
    sample: false,
    tone: 1,
    cover: { kind: "ad", ratio: "4/5", image: "/work/design/kamal-wahba.jpg" },
  },
];

export const usedCategories = categories.filter(
  (c) => c.key === "all" || projects.some((p) => p.category === c.key)
);

// Real reels made by the ACD team. Files live in /public/work/
// (540x960 MP4 + a JPG cover). Order: strongest edits first.
export type ReelItem = { client: string; title: L; video: string; image: string };
export const reels: ReelItem[] = [
  { client: "BGT Auto", title: { en: "Volkswagen launch night", ar: "ليلة إطلاق فولكس فاجن" }, video: "/work/bgt-vw-launch.mp4", image: "/work/bgt-vw-launch.jpg" },
  { client: "BGT Auto", title: { en: "Showroom opening", ar: "افتتاح المعرض" }, video: "/work/bgt-showroom.mp4", image: "/work/bgt-showroom.jpg" },
  { client: "One Rose Clinic", title: { en: "Inside the clinic", ar: "جوه العيادة" }, video: "/work/one-rose-clinic.mp4", image: "/work/one-rose-clinic.jpg" },
  { client: "EGOIR", title: { en: "The call", ar: "المكالمة" }, video: "/work/egoir-call.mp4", image: "/work/egoir-call.jpg" },
  { client: "Othaim", title: { en: "Ramadan ready", ar: "جاهزين لرمضان" }, video: "/work/othaim-ramadan.mp4", image: "/work/othaim-ramadan.jpg" },
  { client: "RiseUp × TikTok", title: { en: "Event coverage", ar: "تغطية إيفنت" }, video: "/work/riseup-tiktok.mp4", image: "/work/riseup-tiktok.jpg" },
  { client: "Restart Village", title: { en: "Meet the GM", ar: "مع المدير العام" }, video: "/work/restart-village.mp4", image: "/work/restart-village.jpg" },
  { client: "EGOIR", title: { en: "Lookbook", ar: "لوك بوك" }, video: "/work/egoir-lookbook.mp4", image: "/work/egoir-lookbook.jpg" },
  { client: "Jeddah City", title: { en: "Project explainer", ar: "شرح المشروع" }, video: "/work/jeddah-city.mp4", image: "/work/jeddah-city.jpg" },
];

// Client wordmarks for the logo strip. Add `logo: "/clients/name.svg"` for a real logo.
export const clients: { name: string; logo?: string; style: 0 | 1 | 2 | 3 }[] = [
  { name: "One Rose Clinic", style: 0 },
  { name: "BGT Auto", style: 2 },
  { name: "EGOIR", style: 1 },
  { name: "Othaim", style: 3 },
  { name: "Restart Village", style: 1 },
  { name: "RiseUp", style: 2 },
  { name: "ELAK", style: 0 },
  { name: "Limousine", style: 3 },
  { name: "Y-Store", style: 1 },
  { name: "Vortex Medical", style: 2 },
  { name: "Original Events", style: 0 },
  { name: "Super Clean", style: 3 },
  { name: "Sayad Auto", style: 1 },
  { name: "Kamal Wahba", style: 2 },
];

// Name to show: empty slots read "Coming soon".
export const nameOf = (p: Project, lang: "en" | "ar") => p.name || sampleLabel[lang];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
