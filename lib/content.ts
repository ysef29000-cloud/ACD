// All site copy lives here. English is primary, Arabic secondary.
// Edit text here; components never hard-code copy.

export type Lang = "en" | "ar";

export const contact = {
  // TODO(ACD): confirm these before launch.
  whatsapp: "201038480026", // international format, no "+"
  whatsappDisplay: "+20 103 848 0026",
  email: "altctrldelete.agency@gmail.com",
  instagram: "altctrldelete.agency",
  city: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  coords: "30.0444° N, 31.2357° E",
};

export type Service = {
  label: string;
  title: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  status: string; // e.g. "In progress", "Live"
  objective: string;
  did: string[];
  results: { value: string; label: string }[]; // empty = "coming soon"
  platforms: string[];
};

type Dict = {
  dir: "ltr" | "rtl";
  nav: { about: string; services: string; work: string; process: string; contact: string; cta: string; switchLang: string };
  hero: {
    kicker: string;
    word: string;
    titleDim: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    sub: string;
    tags: string[];
    primary: string;
    secondary: string;
    scroll: string;
  };
  marquee: string[];
  about: {
    tag: string;
    title: string;
    titleAccent: string;
    body: string;
    stats: { value: string; label: string }[];
  };
  services: { tag: string; title: string; titleAccent: string; intro: string; items: Service[] };
  work: {
    tag: string;
    title: string;
    titleAccent: string;
    intro: string;
    objective: string;
    did: string;
    results: string;
    resultsSoon: string;
    cases: CaseStudy[];
    slotTitle: string;
    slotBody: string;
  };
  process: {
    tag: string;
    title: string;
    titleAccent: string;
    steps: { key: string; title: string; body: string }[];
  };
  contact: {
    tag: string;
    title: string;
    titleAccent: string;
    body: string;
    name: string;
    phone: string;
    email: string;
    message: string;
    send: string;
    or: string;
  };
  footer: { rights: string; tagline: string };
};

export const dict: Record<Lang, Dict> = {
  en: {
    dir: "ltr",
    nav: {
      about: "About",
      services: "Services",
      work: "Work",
      process: "Process",
      contact: "Contact",
      cta: "Start a project",
      switchLang: "عربي",
    },
    hero: {
      kicker: "Creative marketing agency",
      word: "RESTART",
      titleDim: "We don't fix your marketing.",
      titleBefore: "We ",
      titleAccent: "restart",
      titleAfter: " it.",
      sub: "Strategy, content, production and ads under one roof. One team that takes your brand from idea to results.",
      tags: ["Reels", "Paid Ads", "Branding", "Content", "Strategy", "UGC", "Photography", "Moderation", "Reports", "Copywriting", "TikTok", "Instagram"],
      primary: "Start a project",
      secondary: "See our work",
      scroll: "Scroll",
    },
    marquee: ["Social Media", "Reels", "Branding", "Paid Ads", "Content", "Production", "Strategy"],
    about: {
      tag: "About",
      title: "One full team.",
      titleAccent: "One restart button.",
      body: "ACD (Alt Ctrl Delete) is a full-service marketing team. We don't patch what isn't working; we step back, rethink it and rebuild it. From the first idea to the last report, everything is made in-house by one team that owns the result.",
      stats: [
        { value: "07", label: "Services under one roof" },
        { value: "01", label: "Team, end to end" },
        { value: "03", label: "Platforms we run daily" },
      ],
    },
    services: {
      tag: "Services",
      title: "Everything your brand needs,",
      titleAccent: "nothing it doesn't.",
      intro: "Pick a single service or let us run the whole thing.",
      items: [
        { label: "Strategy", title: "Account Management", body: "Monthly plan, scheduling and performance tracking across Facebook, Instagram and TikTok." },
        { label: "Production", title: "Reels", body: "Idea, script, shoot, edit, caption and publish. Built to stop the scroll." },
        { label: "Design", title: "Social Design", body: "Posts, carousels, stories, reel covers and ad creatives with one consistent look." },
        { label: "Production", title: "Photography & UGC", body: "Photographers, content creators and models for your place, team and product." },
        { label: "Performance", title: "Paid Ads", body: "Campaign setup, creative testing and budget allocation driven by results." },
        { label: "Community", title: "Moderation", body: "Replies to comments and messages every day, and every lead handed to your team." },
        { label: "Data", title: "Reporting", body: "Weekly publishing reports and monthly numbers on reach, leads and spend." },
        { label: "Identity", title: "Branding", body: "Positioning, visual identity and tone of voice for brands that need a fresh start." },
      ],
    },
    work: {
      tag: "Work",
      title: "Real brands.",
      titleAccent: "Real restarts.",
      intro: "A look at what we're building with our clients.",
      objective: "Objective",
      did: "What we do",
      results: "Results",
      resultsSoon: "Results coming soon",
      cases: [
        {
          slug: "one-rose-clinic",
          client: "One Rose Clinic",
          sector: "Healthcare & Beauty",
          status: "In progress",
          objective: "Build the clinic's social presence from day one and turn followers into booked appointments.",
          did: ["Account management on 3 platforms", "10 reels a month", "Unlimited design", "Photography & UGC", "Paid ads", "Daily moderation"],
          results: [],
          platforms: ["Instagram", "Facebook", "TikTok"],
        },
      ],
      slotTitle: "Your brand here",
      slotBody: "We're taking on a few new partners this season.",
    },
    process: {
      tag: "Process",
      title: "How we",
      titleAccent: "restart a brand.",
      steps: [
        { key: "Alt", title: "Look at it differently", body: "We audit your accounts, audience and competitors to find the angle nobody is using." },
        { key: "Ctrl", title: "Take control", body: "A clear plan: what we post, where, when, and what every piece should achieve." },
        { key: "Delete", title: "Cut what doesn't work", body: "No content for the sake of content. Anything that doesn't move the numbers goes." },
        { key: "Enter", title: "Restart & grow", body: "We launch, measure every week and keep improving what's working." },
      ],
    },
    contact: {
      tag: "Contact",
      title: "Ready for a",
      titleAccent: "restart?",
      body: "Tell us about your brand. We'll get back to you on WhatsApp.",
      name: "Name",
      phone: "Phone number",
      email: "Email",
      message: "Tell us about your brand",
      send: "Send request",
      or: "Or reach us directly",
    },
    footer: { rights: "All rights reserved.", tagline: "We don't fix your marketing. We restart it." },
  },

  ar: {
    dir: "rtl",
    nav: {
      about: "مين إحنا",
      services: "خدماتنا",
      work: "شغلنا",
      process: "بنشتغل إزاي",
      contact: "تواصل",
      cta: "ابدأ مشروعك",
      switchLang: "EN",
    },
    hero: {
      kicker: "وكالة تسويق إبداعي",
      word: "RESTART",
      titleDim: "إحنا مش بنصلّح التسويق بتاعك.",
      titleBefore: "إحنا بنعمله ",
      titleAccent: "Restart",
      titleAfter: ".",
      sub: "استراتيجية ومحتوى وإنتاج وإعلانات تحت سقف واحد. تيم واحد بياخد البراند بتاعك من الفكرة للنتيجة.",
      tags: ["ريلز", "إعلانات", "براندينج", "محتوى", "استراتيجية", "UGC", "تصوير", "موديريشن", "تقارير", "كوبي رايتنج", "تيك توك", "إنستجرام"],
      primary: "ابدأ مشروعك",
      secondary: "شوف شغلنا",
      scroll: "انزل",
    },
    marquee: ["سوشيال ميديا", "ريلز", "براندينج", "إعلانات", "محتوى", "إنتاج", "استراتيجية"],
    about: {
      tag: "مين إحنا",
      title: "تيم واحد متكامل.",
      titleAccent: "وزرار Restart واحد.",
      body: "ACD (Alt Ctrl Delete) تيم تسويق متكامل. إحنا مش بنرقّع اللي مش شغّال؛ بنرجع خطوة، نفكر من الأول ونبنيه صح. من أول فكرة لآخر تقرير، كل حاجة بتتعمل جوه التيم، وإحنا مسؤولين عن النتيجة.",
      stats: [
        { value: "07", label: "خدمات تحت سقف واحد" },
        { value: "01", label: "تيم من الأول للآخر" },
        { value: "03", label: "منصات بنديرها يوميًا" },
      ],
    },
    services: {
      tag: "خدماتنا",
      title: "كل اللي البراند بتاعك محتاجه،",
      titleAccent: "ومفيش حاجة زيادة.",
      intro: "اختار خدمة واحدة أو سيبنا نمسك كل حاجة.",
      items: [
        { label: "استراتيجية", title: "إدارة الحسابات", body: "خطة شهرية وجدولة ومتابعة أداء على فيسبوك وإنستجرام وتيك توك." },
        { label: "إنتاج", title: "الريلز", body: "فكرة وسكريبت وتصوير ومونتاج وكابشن ونشر. معمولة عشان توقّف السكرول." },
        { label: "تصميم", title: "التصميمات", body: "بوستات وكاروسيل وستوري وأغلفة ريلز ومواد إعلانية بشكل واحد متناسق." },
        { label: "إنتاج", title: "التصوير وUGC", body: "فوتوجرافر وصنّاع محتوى وموديلز للمكان والتيم والمنتج." },
        { label: "أداء", title: "الإعلانات", body: "إعداد الحملات واختبار الإعلانات وتوزيع الميزانية حسب النتايج." },
        { label: "مجتمع", title: "الموديريشن", body: "رد يومي على الكومنتات والرسايل، وكل عميل محتمل بيوصل للتيم بتاعك." },
        { label: "أرقام", title: "التقارير", body: "تقرير أسبوعي بالنشر، وشهري بالأرقام والوصول والإنفاق." },
        { label: "هوية", title: "البراندينج", body: "تموضع وهوية بصرية ونبرة صوت للبراندات اللي محتاجة بداية جديدة." },
      ],
    },
    work: {
      tag: "شغلنا",
      title: "براندات حقيقية.",
      titleAccent: "وRestart حقيقي.",
      intro: "نظرة على اللي بنبنيه مع عملائنا.",
      objective: "الهدف",
      did: "بنعمل إيه",
      results: "النتايج",
      resultsSoon: "النتايج قريب",
      cases: [
        {
          slug: "one-rose-clinic",
          client: "One Rose Clinic",
          sector: "رعاية صحية وتجميل",
          status: "شغالين عليه",
          objective: "بناء حضور العيادة على السوشيال ميديا من أول يوم، وتحويل المتابعين لحجوزات.",
          did: ["إدارة ٣ منصات", "١٠ ريلز في الشهر", "تصميمات غير محدودة", "تصوير وUGC", "إعلانات ممولة", "موديريشن يومي"],
          results: [],
          platforms: ["Instagram", "Facebook", "TikTok"],
        },
      ],
      slotTitle: "البراند بتاعك هنا",
      slotBody: "بنستقبل عدد محدود من الشركاء الجداد الموسم ده.",
    },
    process: {
      tag: "بنشتغل إزاي",
      title: "إزاي بنعمل",
      titleAccent: "Restart للبراند.",
      steps: [
        { key: "Alt", title: "نبص من زاوية تانية", body: "نراجع حساباتك وجمهورك ومنافسينك عشان نلاقي الزاوية اللي محدش مستخدمها." },
        { key: "Ctrl", title: "نمسك الدفة", body: "خطة واضحة: ننشر إيه، وفين، وإمتى، وكل قطعة هدفها إيه." },
        { key: "Delete", title: "نشيل اللي مش شغال", body: "مفيش محتوى عشان المحتوى. أي حاجة مش بتحرّك الأرقام بتتشال." },
        { key: "Enter", title: "Restart ونكبر", body: "نطلق، ونقيس كل أسبوع، ونطوّر اللي شغال." },
      ],
    },
    contact: {
      tag: "تواصل",
      title: "جاهز تعمل",
      titleAccent: "Restart؟",
      body: "احكيلنا عن البراند بتاعك، وهنرد عليك على واتساب.",
      name: "الاسم",
      phone: "رقم الموبايل",
      email: "الإيميل",
      message: "احكيلنا عن البراند بتاعك",
      send: "ابعت الطلب",
      or: "أو كلمنا على طول",
    },
    footer: { rights: "كل الحقوق محفوظة.", tagline: "إحنا مش بنصلّح التسويق بتاعك. إحنا بنعمله Restart." },
  },
};
