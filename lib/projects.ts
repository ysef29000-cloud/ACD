// Projects, reels and clients shown on the site.
//
// Every entry with `sample: true` is PLACEHOLDER content (made-up brand,
// made-up numbers) so the layout can be judged. Replace or delete all of
// them before launch. To use a real picture or video, put the file in
// /public/work/ and set `image: "/work/name.jpg"` (or `video`).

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

const sampleLabel: L = { en: "Sample project", ar: "مشروع تجريبي" };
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
    cover: { kind: "post", ratio: "4/5" },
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
    slug: "kahwa-house",
    name: "Kahwa House",
    sector: { en: "Café & Coffee", ar: "كافيه وقهوة" },
    category: "reels",
    year: "2026",
    sample: true,
    tone: 1,
    cover: { kind: "reel", ratio: "9/16", views: "48K" },
    featured: {
      visual: "ads",
      objective: {
        en: "Turn a neighbourhood café into the place everyone posts from.",
        ar: "نحوّل كافيه في الحي لمكان كل الناس بتصوّر وتنزّل منه.",
      },
      did: [
        { en: "Reels strategy", ar: "استراتيجية ريلز" },
        { en: "Weekly shoots", ar: "تصوير أسبوعي" },
        { en: "Creator collabs", ar: "تعاون مع صنّاع محتوى" },
        { en: "Paid ads", ar: "إعلانات ممولة" },
      ],
      results: [
        { value: "+240%", label: { en: "Instagram reach", ar: "وصول إنستجرام" } },
        { value: "3.1K", label: { en: "New followers", ar: "متابع جديد" } },
        { value: "48K", label: { en: "Top reel views", ar: "مشاهدات أعلى ريل" } },
      ],
      platforms: ["Instagram", "TikTok"],
    },
  },
  {
    slug: "pulse-gym",
    name: "Pulse Gym",
    sector: { en: "Fitness", ar: "جيم ولياقة" },
    category: "ads",
    year: "2026",
    sample: true,
    tone: 0,
    cover: { kind: "ad", ratio: "1/1" },
    featured: {
      visual: "phone",
      objective: {
        en: "Fill the new branch with members in its first 90 days.",
        ar: "نملا الفرع الجديد مشتركين في أول ٩٠ يوم.",
      },
      did: [
        { en: "Lead-gen campaigns", ar: "حملات جمع عملاء" },
        { en: "Ad creatives", ar: "تصميمات إعلانية" },
        { en: "WhatsApp funnel", ar: "فانل واتساب" },
        { en: "Weekly reports", ar: "تقارير أسبوعية" },
      ],
      results: [
        { value: "1,250", label: { en: "Leads", ar: "عميل محتمل" } },
        { value: "-38%", label: { en: "Cost per lead", ar: "تكلفة العميل" } },
        { value: "4.2x", label: { en: "Return on ad spend", ar: "العائد على الإعلان" } },
      ],
      platforms: ["Facebook", "Instagram"],
    },
  },
  {
    slug: "noura-skincare",
    name: "Noura Skincare",
    sector: { en: "Beauty", ar: "تجميل وعناية" },
    category: "branding",
    year: "2026",
    sample: true,
    tone: 3,
    cover: { kind: "brand", ratio: "4/5" },
    featured: {
      visual: "brand",
      objective: {
        en: "Launch a homegrown skincare line with an identity that stands next to global brands.",
        ar: "إطلاق براند عناية مصري بهوية تقف جنب البراندات العالمية.",
      },
      did: [
        { en: "Naming & positioning", ar: "الاسم والتموضع" },
        { en: "Logo & identity", ar: "اللوجو والهوية" },
        { en: "Packaging", ar: "التغليف" },
        { en: "Launch content", ar: "محتوى الإطلاق" },
      ],
      results: [
        { value: "12", label: { en: "Brand assets", ar: "عنصر هوية" } },
        { value: "3", label: { en: "Product lines", ar: "خطوط منتجات" } },
        { value: "1", label: { en: "Launch campaign", ar: "حملة إطلاق" } },
      ],
      platforms: ["Identity", "Packaging", "Social"],
      palette: ["#BF000A", "#F7D9DA", "#241F21", "#FFFFFF"],
    },
  },
  {
    slug: "grill-street",
    name: "Grill Street",
    sector: { en: "Restaurant", ar: "مطعم" },
    category: "reels",
    year: "2026",
    sample: true,
    tone: 0,
    cover: { kind: "reel", ratio: "9/16", views: "22K" },
  },
  {
    slug: "sahel-stays",
    name: "Sahel Stays",
    sector: { en: "Travel & Stays", ar: "سفر وإقامة" },
    category: "photo",
    year: "2026",
    sample: true,
    tone: 2,
    cover: { kind: "photo", ratio: "16/10" },
  },
  {
    slug: "mint-dental",
    name: "Mint Dental",
    sector: { en: "Healthcare", ar: "رعاية صحية" },
    category: "social",
    year: "2026",
    sample: true,
    tone: 3,
    cover: { kind: "post", ratio: "4/5" },
  },
  {
    slug: "urban-threads",
    name: "Urban Threads",
    sector: { en: "Fashion", ar: "أزياء" },
    category: "ads",
    year: "2026",
    sample: true,
    tone: 1,
    cover: { kind: "ad", ratio: "4/5" },
  },
  {
    slug: "byte-academy",
    name: "Byte Academy",
    sector: { en: "Education", ar: "تعليم" },
    category: "social",
    year: "2026",
    sample: true,
    tone: 2,
    cover: { kind: "post", ratio: "1/1" },
  },
  {
    slug: "oasis-water",
    name: "Oasis Water",
    sector: { en: "FMCG", ar: "منتجات استهلاكية" },
    category: "branding",
    year: "2026",
    sample: true,
    tone: 0,
    cover: { kind: "brand", ratio: "1/1" },
  },
  {
    slug: "cairo-bloom",
    name: "Cairo Bloom",
    sector: { en: "Flowers & Gifts", ar: "ورد وهدايا" },
    category: "photo",
    year: "2026",
    sample: true,
    tone: 3,
    cover: { kind: "photo", ratio: "4/5" },
  },
];

// Reels strip. `project` must match a project slug.
export const reels: { project: string; title: L; views: string; image?: string; video?: string; sample: boolean }[] = [
  { project: "kahwa-house", title: { en: "Morning rush", ar: "زحمة الصبح" }, views: "48K", sample: true },
  { project: "grill-street", title: { en: "Behind the grill", ar: "ورا الشوّاية" }, views: "22K", sample: true },
  { project: "pulse-gym", title: { en: "Day one", ar: "أول يوم" }, views: "15K", sample: true },
  { project: "one-rose-clinic", title: { en: "Meet the team", ar: "اتعرّف على التيم" }, views: "", sample: true },
  { project: "noura-skincare", title: { en: "Launch teaser", ar: "تيزر الإطلاق" }, views: "31K", sample: true },
  { project: "urban-threads", title: { en: "Drop 02", ar: "الدروب التاني" }, views: "12K", sample: true },
  { project: "byte-academy", title: { en: "Class in 30s", ar: "حصة في ٣٠ ثانية" }, views: "9K", sample: true },
];

// Client wordmarks for the logo strip. Add `logo: "/clients/name.svg"` for a real logo.
// Everything except One Rose Clinic is a placeholder name.
export const clients: { name: string; logo?: string; style: 0 | 1 | 2 | 3 }[] = [
  { name: "One Rose Clinic", style: 0 },
  { name: "Kahwa House", style: 1 },
  { name: "PULSE", style: 2 },
  { name: "noura", style: 3 },
  { name: "Grill Street", style: 1 },
  { name: "SAHEL STAYS", style: 2 },
  { name: "mint dental", style: 3 },
  { name: "Urban Threads", style: 0 },
  { name: "BYTE", style: 2 },
  { name: "Oasis", style: 1 },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
