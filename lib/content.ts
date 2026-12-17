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

type Step = { key: string; title: string; sub: string; lead: string; body: string; note: string };
type Item = { title: string; sub: string; body: string };

type Dict = {
  dir: "ltr" | "rtl";
  nav: { menu: string; close: string; cta: string; switchLang: string; items: { id: string; label: string }[] };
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
  about: {
    label: string;
    q: string;
    qBold: string;
    line2: string;
    body: string;
    cairoLabel: string;
    cairoTitle: string;
    cairoBold: string;
    cairoBody: string;
    cairoItems: { title: string; body: string }[];
    closeThin: string;
    closeBold: string;
  };
  method: { label: string; title: string; titleBold: string; steps: Step[]; finale: string; finaleBold: string };
  services: { label: string; title: string; titleBold: string; items: Item[] };
  work: {
    label: string;
    collageTag: string;
    collageTitle: string;
    title: string;
    titleBold: string;
    body: string;
    perMonth: string;
    platforms: string;
    design: string;
    seeStories: string;
    objective: string;
    did: string;
    results: string;
    resultsSoon: string;
    allTitle: string;
    allBold: string;
    view: string;
    yourTitle: string;
    yourBody: string;
  };
  stories: { label: string; title: string; titleBold: string; body: string; prev: string; next: string; hint: string; category: string };
  reels: { title: string; titleBold: string; intro: string; prev: string; next: string };
  results: {
    label: string;
    title: string;
    titleBold: string;
    body: string;
    storyLabel: string;
    sample: string;
    metric: string;
    before: string;
    after: string;
    stats: { value: string; label: string }[];
    clients: string;
  };
  team: {
    label: string;
    title: string;
    titleBold: string;
    body: string;
    groups: { title: string; roles: string }[];
    join: string;
    joinBody: string;
  };
  contact: {
    label: string;
    title: string;
    titleBold: string;
    body: string;
    steps: { title: string; body: string }[];
    or: string;
    copy: string;
    copied: string;
    brief: {
      title: string;
      hello: string;
      q: { goal: string; needs: string; where: string; budget: string; you: string };
      keys: { goal: string; needs: string; where: string; budget: string; name: string; phone: string; brand: string; notes: string };
      goals: string[];
      needs: string[];
      where: string[];
      budgets: string[];
      name: string;
      phone: string;
      brand: string;
      notes: string;
      back: string;
      next: string;
      send: string;
    };
  };
  footer: { line: string; rights: string; tagline: string; follow: string };
  float: { whatsapp: string };
};

export const dict: Record<Lang, Dict> = {
  en: {
    dir: "ltr",
    nav: {
      menu: "Menu",
      close: "Close",
      cta: "Start a project",
      switchLang: "عربي",
      items: [
        { id: "about", label: "About" },
        { id: "method", label: "Method" },
        { id: "services", label: "Services" },
        { id: "work", label: "Work" },
        { id: "stories", label: "Stories" },
        { id: "results", label: "Results" },
        { id: "team", label: "Team" },
        { id: "contact", label: "Contact" },
      ],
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
    about: {
      label: "01 — About",
      q: "What is",
      qBold: "ACD?",
      line2: "One team behind one restart button.",
      body: "ACD (Alt Ctrl Delete) is a full-service marketing team from Cairo. We don't patch what isn't working. We step back, rethink it and rebuild it, from the first idea to the last report.",
      cairoLabel: "Cairo-born · Scroll-native",
      cairoTitle: "Made in Cairo.",
      cairoBold: "Built for the feed.",
      cairoBody: "We know how Egyptians scroll, what makes them stop, and what makes them send you a message.",
      cairoItems: [
        { title: "Local depth.", body: "Real audiences, real dialect, real trends. Content that sounds like your customers, not like a translation." },
        { title: "Feed fluency.", body: "Reels, stories, ads and DMs. We build for the apps your customers open fifty times a day." },
      ],
      closeThin: "One team. Every format.",
      closeBold: "A restart you can measure.",
    },
    method: {
      label: "02 — Method",
      title: "Three keys.",
      titleBold: "One restart.",
      steps: [
        {
          key: "Alt",
          title: "A new angle",
          sub: "Audit · Research · Positioning",
          lead: "Every brand has an angle no one has claimed yet.",
          body: "We study your accounts, your audience and your market until we find the position only you can own.",
          note: "Complimentary Restart Audit for new brands",
        },
        {
          key: "Ctrl",
          title: "Full control",
          sub: "Strategy · Calendar · System",
          lead: "Strategy before content.",
          body: "Every post has a place, a date and a purpose. One calendar, one visual language, one voice across every platform.",
          note: "Your monthly plan is approved before anything goes live",
        },
        {
          key: "Delete",
          title: "Only what performs",
          sub: "Data · Testing · Focus",
          lead: "Nothing stays without a reason.",
          body: "We test hooks, formats and creatives continuously, and remove anything that doesn't move your numbers.",
          note: "Weekly reporting. No end-of-month surprises",
        },
        {
          key: "Enter",
          title: "Restart. Then scale.",
          sub: "Launch · Ads · Growth",
          lead: "Launch. Measure. Scale.",
          body: "Content, campaigns and community management running daily, with every qualified lead delivered straight to your sales team.",
          note: "Leads delivered directly to your WhatsApp",
        },
      ],
      finale: "Ctrl + Alt + Delete",
      finaleBold: "= Restart.",
    },
    services: {
      label: "03 — Services",
      title: "One partner.",
      titleBold: "Every skill your brand needs.",
      items: [
        { title: "Account Management", sub: "Plan · Calendar · Platforms", body: "Monthly plan, scheduling and performance tracking across Facebook, Instagram and TikTok." },
        { title: "Reels", sub: "Idea · Script · Shoot · Edit", body: "Idea, script, shoot, edit, caption and publish. Built to stop the scroll." },
        { title: "Social Design", sub: "Posts · Carousels · Stories", body: "Posts, carousels, stories, reel covers and ad creatives with one consistent look." },
        { title: "Photography & UGC", sub: "Photo · Creators · Models", body: "Photographers, content creators and models for your place, team and product." },
        { title: "Paid Ads", sub: "Meta · TikTok · Google", body: "Campaign setup, creative testing and budget allocation driven by results." },
        { title: "Moderation", sub: "Comments · DMs · Leads", body: "Replies to comments and messages every day, and every lead handed to your team." },
        { title: "Reporting", sub: "Weekly · Monthly · Insights", body: "Weekly publishing reports and monthly numbers on reach, leads and spend." },
        { title: "Branding", sub: "Identity · Voice · Positioning", body: "Positioning, visual identity and tone of voice for brands that need a fresh start." },
        { title: "Content", sub: "Strategy · Copy · Scripts", body: "Content pillars, captions and scripts written for your audience, in Arabic and English." },
        { title: "Websites", sub: "Design · Build · Launch", body: "Fast, considered websites that carry your brand and turn visits into enquiries." },
        { title: "Full Marketing", sub: "Idea · Launch · Growth", body: "Your entire marketing in one team's hands: strategy, content, website and ads, end to end." },
      ],
    },
    work: {
      label: "04 — Work",
      collageTag: "Idea · Content · Every format",
      collageTitle: "Five brands, one standard",
      title: "One idea.",
      titleBold: "Every format.",
      body: "One concept stretched into reels, posts, stories and ads without losing its meaning.",
      perMonth: "Reels a month",
      platforms: "Platforms",
      design: "Design",
      seeStories: "See the stories",
      objective: "Objective",
      did: "What we do",
      results: "Results",
      resultsSoon: "Results coming soon",
      allTitle: "Every project,",
      allBold: "one standard.",
      view: "View project",
      yourTitle: "Your brand here",
      yourBody: "We're taking on a few new partners this season.",
    },
    stories: {
      label: "05 — Stories",
      title: "We don't just post.",
      titleBold: "We build systems that sell.",
      body: "Tap a brand to see what we did for it.",
      prev: "Previous brand",
      next: "Next brand",
      hint: "Tap to skip · Hold to pause",
      category: "Category",
    },
    reels: {
      title: "Made to",
      titleBold: "stop the scroll.",
      intro: "Idea, script, shoot and edit, all in-house.",
      prev: "Previous",
      next: "Next",
    },
    results: {
      label: "06 — Results",
      title: "Numbers,",
      titleBold: "not opinions.",
      body: "Every restart is measured. The real numbers go up here as each campaign closes.",
      storyLabel: "Growth story",
      sample: "Sample data",
      metric: "Instagram followers · 90 days",
      before: "Before",
      after: "After",
      stats: [
        { value: "18", label: "Brands that trust us" },
        { value: "49", label: "Projects delivered" },
        { value: "11", label: "Services under one roof" },
      ],
      clients: "Brands that trusted the restart",
    },
    team: {
      label: "07 — Team",
      title: "One team.",
      titleBold: "Full stack.",
      body: "Strategists, designers, editors, photographers and media buyers, in one room and on one plan.",
      groups: [
        { title: "Strategy & Accounts", roles: "Account managers · Strategists · Copywriters" },
        { title: "Creative & Design", roles: "Art direction · Graphic design · Motion" },
        { title: "Production", roles: "Photographers · Videographers · Editors · UGC creators" },
        { title: "Performance & Data", roles: "Media buyers · Moderators · Reporting" },
      ],
      join: "Join the team",
      joinBody: "Creative and hungry? Send us your work.",
    },
    contact: {
      label: "08 — Contact",
      title: "Ready for a",
      titleBold: "restart?",
      body: "Build your brief in 30 seconds. It lands straight in our WhatsApp.",
      steps: [
        { title: "Free Restart audit", body: "We look at your accounts and tell you what we'd change." },
        { title: "Clear proposal", body: "Scope, deliverables and price, in writing." },
        { title: "Kickoff", body: "First plan, first shoot, first post." },
      ],
      or: "Or reach us directly",
      copy: "Copy",
      copied: "Copied",
      brief: {
        title: "Start with a brief",
        hello: "Hi ACD, I'd like a restart.",
        q: { goal: "What's the goal?", needs: "What do you need?", where: "Where should it run?", budget: "Monthly budget (EGP)", you: "About you" },
        keys: { goal: "Goal", needs: "Needs", where: "Platforms", budget: "Budget", name: "Name", phone: "Phone", brand: "Brand", notes: "Notes" },
        goals: ["Launch", "Awareness", "Sales", "Rebrand", "Always-on"],
        needs: ["Reels", "Social media", "Design", "Photography", "Paid ads", "Branding", "Moderation", "Reports"],
        where: ["Instagram", "Facebook", "TikTok", "Snapchat", "LinkedIn", "Website"],
        budgets: ["Under 20K", "20K – 50K", "50K – 100K", "100K+"],
        name: "Your name",
        phone: "Phone number",
        brand: "Brand name",
        notes: "Anything else?",
        back: "Back",
        next: "Next",
        send: "Send on WhatsApp",
      },
    },
    footer: {
      line: "Creative marketing agency",
      rights: "All rights reserved.",
      tagline: "We don't fix your marketing. We restart it.",
      follow: "Follow the restart",
    },
    float: { whatsapp: "WhatsApp" },
  },

  ar: {
    dir: "rtl",
    nav: {
      menu: "القائمة",
      close: "إغلاق",
      cta: "ابدأ مشروعك",
      switchLang: "EN",
      items: [
        { id: "about", label: "مين إحنا" },
        { id: "method", label: "طريقتنا" },
        { id: "services", label: "خدماتنا" },
        { id: "work", label: "شغلنا" },
        { id: "stories", label: "قصص" },
        { id: "results", label: "النتايج" },
        { id: "team", label: "التيم" },
        { id: "contact", label: "تواصل" },
      ],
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
    about: {
      label: "01 — مين إحنا",
      q: "يعني إيه",
      qBold: "ACD؟",
      line2: "تيم واحد ورا زرار Restart واحد.",
      body: "ACD (Alt Ctrl Delete) تيم تسويق متكامل من القاهرة. إحنا مش بنرقّع اللي مش شغّال؛ بنرجع خطوة، نفكر من الأول ونبنيه صح، من أول فكرة لآخر تقرير.",
      cairoLabel: "من القاهرة · للسكرول",
      cairoTitle: "معمول في القاهرة.",
      cairoBold: "ومتصمم للفيد.",
      cairoBody: "عارفين المصريين بيسكرولوا إزاي، وإيه اللي بيوقّفهم، وإيه اللي بيخليهم يبعتولك رسالة.",
      cairoItems: [
        { title: "فاهمين السوق.", body: "جمهور حقيقي ولهجة حقيقية وتريندات حقيقية. محتوى بيتكلم زي عملاءك، مش ترجمة." },
        { title: "فاهمين الفيد.", body: "ريلز وستوري وإعلانات ورسايل. بنبني للأبلكيشنز اللي عملاءك بيفتحوها خمسين مرة في اليوم." },
      ],
      closeThin: "تيم واحد. كل الفورمات.",
      closeBold: "وRestart تقدر تقيسه.",
    },
    method: {
      label: "02 — طريقتنا",
      title: "ثلاث مفاتيح.",
      titleBold: "Restart واحد.",
      steps: [
        {
          key: "Alt",
          title: "زاوية جديدة",
          sub: "تحليل · بحث · تموضع",
          lead: "لكل براند زاوية لم يسبقه إليها أحد.",
          body: "ندرس حساباتك وجمهورك والسوق من حولك، حتى نصل إلى المكانة التي لا يملكها أحد سواك.",
          note: "Restart Audit مجاني للعلامات الجديدة",
        },
        {
          key: "Ctrl",
          title: "تحكّم كامل",
          sub: "استراتيجية · خطة نشر · نظام",
          lead: "الاستراتيجية أولًا، ثم المحتوى.",
          body: "لكل منشور مكانه وتوقيته وهدفه. خطة واحدة، وهوية بصرية واحدة، وصوت واحد على كل المنصات.",
          note: "تعتمد خطتك الشهرية قبل نشر أي محتوى",
        },
        {
          key: "Delete",
          title: "نُبقي فقط ما ينجح",
          sub: "بيانات · اختبار · تركيز",
          lead: "لا مكان لمحتوى بلا هدف.",
          body: "نختبر الأفكار والفورمات والإعلانات باستمرار، ونستبعد كل ما لا يحرّك أرقامك.",
          note: "تقارير أسبوعية، بلا مفاجآت آخر الشهر",
        },
        {
          key: "Enter",
          title: "Restart، ثم النمو",
          sub: "إطلاق · إعلانات · نمو",
          lead: "نطلق. نقيس. نضاعف.",
          body: "محتوى وحملات وإدارة تفاعل تعمل يوميًا، وكل عميل مهتم يصل مباشرة إلى فريق مبيعاتك.",
          note: "العملاء المهتمون يصلونك مباشرة على واتساب",
        },
      ],
      finale: "Ctrl + Alt + Delete",
      finaleBold: "= Restart.",
    },
    services: {
      label: "03 — خدماتنا",
      title: "شريك واحد.",
      titleBold: "وكل اللي البراند بتاعك محتاجه.",
      items: [
        { title: "إدارة الحسابات", sub: "خطة · كالندر · منصات", body: "خطة شهرية وجدولة ومتابعة أداء على فيسبوك وإنستجرام وتيك توك." },
        { title: "الريلز", sub: "فكرة · سكريبت · تصوير · مونتاج", body: "فكرة وسكريبت وتصوير ومونتاج وكابشن ونشر. معمولة عشان توقّف السكرول." },
        { title: "التصميمات", sub: "بوستات · كاروسيل · ستوري", body: "بوستات وكاروسيل وستوري وأغلفة ريلز ومواد إعلانية بشكل واحد متناسق." },
        { title: "التصوير وUGC", sub: "تصوير · صنّاع محتوى · موديلز", body: "فوتوجرافر وصنّاع محتوى وموديلز للمكان والتيم والمنتج." },
        { title: "الإعلانات", sub: "ميتا · تيك توك · جوجل", body: "إعداد الحملات واختبار الإعلانات وتوزيع الميزانية حسب النتايج." },
        { title: "الموديريشن", sub: "كومنتات · رسايل · عملاء", body: "رد يومي على الكومنتات والرسايل، وكل عميل محتمل بيوصل للتيم بتاعك." },
        { title: "التقارير", sub: "أسبوعي · شهري · تحليل", body: "تقرير أسبوعي بالنشر، وشهري بالأرقام والوصول والإنفاق." },
        { title: "البراندينج", sub: "هوية · صوت · تموضع", body: "تموضع وهوية بصرية ونبرة صوت للبراندات اللي محتاجة بداية جديدة." },
        { title: "المحتوى", sub: "استراتيجية · كتابة · سكريبتات", body: "محاور محتوى وكابشنز وسكريبتات مكتوبة لجمهورك، بالعربي والإنجليزي." },
        { title: "المواقع", sub: "تصميم · برمجة · إطلاق", body: "مواقع سريعة ومدروسة، تحمل هوية علامتك وتحوّل الزيارة إلى استفسار." },
        { title: "التسويق المتكامل", sub: "فكرة · إطلاق · نمو", body: "تسويقك بالكامل مع فريق واحد: الاستراتيجية والمحتوى والموقع والإعلانات، من البداية للنهاية." },
      ],
    },
    work: {
      label: "04 — شغلنا",
      collageTag: "فكرة · محتوى · كل الفورمات",
      collageTitle: "خمس علامات، ومعيار واحد",
      title: "فكرة واحدة.",
      titleBold: "بكل الفورمات.",
      body: "فكرة واحدة بتتحول لريلز وبوستات وستوري وإعلانات من غير ما تفقد معناها.",
      perMonth: "ريلز في الشهر",
      platforms: "منصات",
      design: "تصميمات",
      seeStories: "شاهد القصص",
      objective: "الهدف",
      did: "بنعمل إيه",
      results: "النتايج",
      resultsSoon: "النتايج قريب",
      allTitle: "كل مشروع،",
      allBold: "بنفس المستوى.",
      view: "شوف المشروع",
      yourTitle: "البراند بتاعك هنا",
      yourBody: "بنستقبل عدد محدود من الشركاء الجداد الموسم ده.",
    },
    stories: {
      label: "05 — قصص",
      title: "إحنا مش بس بننشر.",
      titleBold: "إحنا بنبني سيستم بيبيع.",
      body: "دوس على أي براند وشوف عملناله إيه.",
      prev: "البراند اللي قبله",
      next: "البراند اللي بعده",
      hint: "دوس عشان تعدّي · اضغط مطوّل عشان توقف",
      category: "المجال",
    },
    reels: {
      title: "معمولة عشان",
      titleBold: "توقّف السكرول.",
      intro: "فكرة وسكريبت وتصوير ومونتاج، كله جوه التيم.",
      prev: "السابق",
      next: "التالي",
    },
    results: {
      label: "06 — النتايج",
      title: "أرقام،",
      titleBold: "مش آراء.",
      body: "كل Restart بيتقاس. والأرقام الحقيقية بتتحط هنا مع قفلة كل حملة.",
      storyLabel: "قصة نمو",
      sample: "أرقام تجريبية",
      metric: "متابعين إنستجرام · ٩٠ يوم",
      before: "قبل",
      after: "بعد",
      stats: [
        { value: "18", label: "علامة تجارية وثقت فينا" },
        { value: "49", label: "مشروع تم تسليمه" },
        { value: "11", label: "خدمة تحت سقف واحد" },
      ],
      clients: "براندات وثقت في الـ Restart",
    },
    team: {
      label: "07 — التيم",
      title: "تيم واحد.",
      titleBold: "بكل المهارات.",
      body: "استراتيجيين ومصممين ومونتيرين ومصورين وميديا باييرز، في أوضة واحدة وعلى خطة واحدة.",
      groups: [
        { title: "استراتيجية وحسابات", roles: "أكاونت مانجرز · استراتيجيين · كوبي رايترز" },
        { title: "كرييتف وتصميم", roles: "آرت دايركشن · جرافيك ديزاين · موشن" },
        { title: "إنتاج", roles: "مصورين فوتو وفيديو · مونتيرين · صنّاع UGC" },
        { title: "أداء وأرقام", roles: "ميديا باييرز · موديريتورز · تقارير" },
      ],
      join: "انضم للتيم",
      joinBody: "مبدع وعندك شغف؟ ابعتلنا شغلك.",
    },
    contact: {
      label: "08 — تواصل",
      title: "جاهز تعمل",
      titleBold: "Restart؟",
      body: "اعمل البريف بتاعك في ٣٠ ثانية، وهيوصلنا على واتساب على طول.",
      steps: [
        { title: "Restart Audit مجاني", body: "نبص على حساباتك ونقولك هنغيّر إيه." },
        { title: "عرض واضح", body: "المطلوب والتسليمات والسعر، مكتوبين." },
        { title: "نبدأ", body: "أول خطة، وأول تصوير، وأول بوست." },
      ],
      or: "أو كلمنا على طول",
      copy: "نسخ",
      copied: "اتنسخ",
      brief: {
        title: "ابدأ بالبريف",
        hello: "أهلًا ACD، عايز أعمل Restart.",
        q: { goal: "إيه الهدف؟", needs: "محتاج إيه؟", where: "هيتنشر فين؟", budget: "الميزانية الشهرية (جنيه)", you: "عرّفنا بيك" },
        keys: { goal: "الهدف", needs: "المطلوب", where: "المنصات", budget: "الميزانية", name: "الاسم", phone: "الموبايل", brand: "البراند", notes: "ملاحظات" },
        goals: ["إطلاق", "انتشار", "مبيعات", "ريبراند", "شغل مستمر"],
        needs: ["ريلز", "سوشيال ميديا", "تصميمات", "تصوير", "إعلانات", "براندينج", "موديريشن", "تقارير"],
        where: ["إنستجرام", "فيسبوك", "تيك توك", "سناب شات", "لينكدإن", "موقع"],
        budgets: ["أقل من 20 ألف", "20 – 50 ألف", "50 – 100 ألف", "أكتر من 100 ألف"],
        name: "اسمك",
        phone: "رقم الموبايل",
        brand: "اسم البراند",
        notes: "حاجة تانية؟",
        back: "رجوع",
        next: "التالي",
        send: "ابعت على واتساب",
      },
    },
    footer: {
      line: "وكالة تسويق إبداعي",
      rights: "كل الحقوق محفوظة.",
      tagline: "إحنا مش بنصلّح التسويق بتاعك. إحنا بنعمله Restart.",
      follow: "تابع الـ Restart",
    },
    float: { whatsapp: "واتساب" },
  },
};
