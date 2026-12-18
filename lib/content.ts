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
      sending: string;
      doneTitle: string;
      doneBody: string;
      error: string;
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
        { title: "Strategy", sub: "Brand · Positioning · Audience", body: "We define who you are, who you speak to and how you win, before anything is made." },
        { title: "Creative", sub: "Concepts · Campaigns · Identity", body: "Big ideas, campaign concepts and visual identities built around one clear message." },
        { title: "Production", sub: "Film · Reels · Photo · Motion", body: "Shoots, reels, photography and motion design, produced in-house from script to final cut." },
        { title: "Media", sub: "Paid social · Google · Performance", body: "Media planning and paid campaigns on Meta, TikTok and Google, optimised for results." },
        { title: "Influence & PR", sub: "Creators · Talent · Communications", body: "Creator partnerships, UGC and communications that put your brand in the right conversations." },
        { title: "Experiences", sub: "Events · Activations · OOH", body: "Launches, events, booths and activations, covered and amplified across every channel." },
        { title: "Digital", sub: "Websites · E-commerce · Journeys", body: "Websites and online stores designed to carry your brand and turn visits into enquiries." },
        { title: "Intelligence", sub: "Analytics · Reporting · Optimisation", body: "Weekly reporting and clear analysis that shows what works, and what to change next." },
      ],
    },
    work: {
      label: "04 — Work",
      collageTag: "Idea · Content · Every format",
      collageTitle: "Third Cup — one idea, five executions",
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
        { value: "08", label: "Services under one roof" },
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
      body: "Build your brief in 30 seconds. It lands straight in our inbox.",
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
        send: "Send",
        sending: "Sending…",
        doneTitle: "Brief received.",
        doneBody: "Thank you. We'll be in touch within 24 hours.",
        error: "Something went wrong. Please try again, or reach us on WhatsApp.",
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
        { id: "about", label: "من نحن" },
        { id: "method", label: "طريقتنا" },
        { id: "services", label: "خدماتنا" },
        { id: "work", label: "أعمالنا" },
        { id: "stories", label: "القصص" },
        { id: "results", label: "النتائج" },
        { id: "team", label: "الفريق" },
        { id: "contact", label: "تواصل معنا" },
      ],
    },
    hero: {
      kicker: "وكالة تسويق إبداعي",
      word: "RESTART",
      titleDim: "لا نُصلح تسويقك.",
      titleBefore: "نمنحه ",
      titleAccent: "Restart",
      titleAfter: ".",
      sub: "استراتيجية ومحتوى وإنتاج وإعلانات تحت سقف واحد. فريق واحد يرافق علامتك من الفكرة الأولى حتى النتيجة.",
      tags: ["ريلز", "إعلانات", "هوية تجارية", "محتوى", "استراتيجية", "UGC", "تصوير", "إدارة التفاعل", "تقارير", "كتابة إبداعية", "تيك توك", "إنستجرام"],
      primary: "ابدأ مشروعك",
      secondary: "استعرض أعمالنا",
      scroll: "مرّر",
    },
    about: {
      label: "01 — من نحن",
      q: "ما هي",
      qBold: "ACD؟",
      line2: "فريق واحد خلف زر Restart واحد.",
      body: "ACD (Alt Ctrl Delete) وكالة تسويق متكاملة من القاهرة. لا نرمّم ما لا يعمل؛ نعود خطوة إلى الوراء، ونعيد التفكير من البداية، ونبني كل شيء على أساس صحيح، من الفكرة الأولى حتى آخر تقرير.",
      cairoLabel: "من القاهرة · إلى الشاشة",
      cairoTitle: "صُنع في القاهرة.",
      cairoBold: "وصُمّم للشاشة.",
      cairoBody: "نعرف كيف يتصفّح جمهورك، وما الذي يستوقفه، وما الذي يدفعه لمراسلتك.",
      cairoItems: [
        { title: "فهم عميق للسوق.", body: "جمهور حقيقي، ولهجة حقيقية، واتجاهات حقيقية. محتوى يتحدث بلغة عملائك، لا بلغة الترجمة." },
        { title: "إتقان كل منصة.", body: "ريلز وستوري وإعلانات ورسائل. نصمّم للتطبيقات التي يفتحها عملاؤك عشرات المرات يوميًا." },
      ],
      closeThin: "فريق واحد. كل الصيغ.",
      closeBold: "وRestart يُقاس بالأرقام.",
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
          lead: "لكل علامة زاوية لم يسبقها إليها أحد.",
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
      titleBold: "وكل ما تحتاجه علامتك.",
      items: [
        { title: "الاستراتيجية", sub: "العلامة · التموضع · الجمهور", body: "نحدد من أنت، ولمن تتحدث، وكيف تتفوّق، قبل أن نصنع أي شيء." },
        { title: "الإبداع", sub: "الأفكار · الحملات · الهوية", body: "أفكار كبيرة ومفاهيم حملات وهويات بصرية، تدور حول رسالة واحدة واضحة." },
        { title: "الإنتاج", sub: "أفلام · ريلز · تصوير · موشن", body: "تصوير فيديو وريلز وتصوير فوتوغرافي وموشن جرافيك، من السيناريو حتى النسخة النهائية داخل فريقنا." },
        { title: "الإعلام", sub: "السوشيال المدفوع · جوجل · الأداء", body: "تخطيط إعلامي وحملات ممولة على ميتا وتيك توك وجوجل، مصمّمة لتحقيق النتائج." },
        { title: "التأثير والعلاقات العامة", sub: "صنّاع المحتوى · المشاهير · الاتصال", body: "شراكات مع صنّاع المحتوى ومحتوى UGC واتصال يضع علامتك في المحادثات الصحيحة." },
        { title: "التجارب", sub: "فعاليات · تفعيلات · إعلانات خارجية", body: "إطلاقات وفعاليات وأجنحة وتفعيلات، نغطيها وننشرها على كل القنوات." },
        { title: "المنتجات الرقمية", sub: "مواقع · متاجر إلكترونية · رحلات رقمية", body: "مواقع ومتاجر إلكترونية تحمل هوية علامتك وتحوّل الزيارة إلى استفسار." },
        { title: "التحليلات", sub: "تحليل · تقارير · تحسين", body: "تقارير أسبوعية وتحليل واضح يبيّن ما ينجح، وما يجب تغييره بعد ذلك." },
      ],
    },
    work: {
      label: "04 — أعمالنا",
      collageTag: "فكرة · محتوى · كل الصيغ",
      collageTitle: "Third Cup — فكرة واحدة، وخمسة تنفيذات",
      title: "فكرة واحدة.",
      titleBold: "بكل الصيغ.",
      body: "فكرة واحدة تتحوّل إلى ريلز ومنشورات وستوري وإعلانات، دون أن تفقد معناها.",
      perMonth: "ريلز في الشهر",
      platforms: "منصات",
      design: "تصميم",
      seeStories: "شاهد القصص",
      objective: "الهدف",
      did: "ما نقدّمه",
      results: "النتائج",
      resultsSoon: "النتائج قريبًا",
      allTitle: "كل مشروع،",
      allBold: "بنفس المستوى.",
      view: "عرض المشروع",
      yourTitle: "علامتك هنا",
      yourBody: "نستقبل عددًا محدودًا من الشركاء الجدد هذا الموسم.",
    },
    stories: {
      label: "05 — القصص",
      title: "لا نكتفي بالنشر.",
      titleBold: "نبني نظامًا يبيع.",
      body: "اختر أي علامة، واكتشف ما صنعناه لها.",
      prev: "العلامة السابقة",
      next: "العلامة التالية",
      hint: "اضغط للتالي · اضغط مطوّلًا للإيقاف",
      category: "المجال",
    },
    reels: {
      title: "محتوى صُنع",
      titleBold: "ليستوقفك.",
      intro: "الفكرة والسيناريو والتصوير والمونتاج، جميعها داخل فريقنا.",
      prev: "السابق",
      next: "التالي",
    },
    results: {
      label: "06 — النتائج",
      title: "أرقام،",
      titleBold: "لا آراء.",
      body: "كل Restart يُقاس. وهذه أرقامنا حتى اليوم.",
      storyLabel: "قصة نمو",
      sample: "أرقام تجريبية",
      metric: "متابعين إنستجرام · ٩٠ يوم",
      before: "قبل",
      after: "بعد",
      stats: [
        { value: "18", label: "علامة تجارية وثقت بنا" },
        { value: "49", label: "مشروعًا مُنجزًا" },
        { value: "08", label: "خدمات تحت سقف واحد" },
      ],
      clients: "علامات وثقت في Restart",
    },
    team: {
      label: "07 — الفريق",
      title: "فريق واحد.",
      titleBold: "بكل المهارات.",
      body: "استراتيجيون ومصممون ومحررو فيديو ومصورون وخبراء إعلانات، في مكان واحد وعلى خطة واحدة.",
      groups: [
        { title: "الاستراتيجية والحسابات", roles: "مديرو حسابات · استراتيجيون · كتّاب محتوى" },
        { title: "الإبداع والتصميم", roles: "إدارة فنية · تصميم جرافيك · موشن جرافيك" },
        { title: "الإنتاج", roles: "تصوير فوتوغرافي وفيديو · مونتاج · صنّاع UGC" },
        { title: "الأداء والبيانات", roles: "خبراء إعلانات · إدارة التفاعل · تقارير" },
      ],
      join: "انضم إلى فريقنا",
      joinBody: "مبدع وشغوف؟ أرسل لنا أعمالك.",
    },
    contact: {
      label: "08 — تواصل معنا",
      title: "حان وقت",
      titleBold: "Restart.",
      body: "جهّز ملخص مشروعك في ٣٠ ثانية، ويصلنا مباشرة.",
      steps: [
        { title: "Restart Audit مجاني", body: "نراجع حساباتك ونحدد ما يجب تغييره." },
        { title: "عرض واضح", body: "النطاق والتسليمات والتكلفة، مكتوبة بوضوح." },
        { title: "ننطلق", body: "الخطة الأولى، والتصوير الأول، والمنشور الأول." },
      ],
      or: "أو تواصل معنا مباشرة",
      copy: "نسخ",
      copied: "تم النسخ",
      brief: {
        title: "ابدأ بملخص مشروعك",
        hello: "مرحبًا ACD، أرغب في Restart لعلامتي.",
        q: { goal: "ما هدفك؟", needs: "ما الذي تحتاجه؟", where: "أين سيُنشر؟", budget: "الميزانية الشهرية (جنيه)", you: "عرّفنا بنفسك" },
        keys: { goal: "الهدف", needs: "المطلوب", where: "المنصات", budget: "الميزانية", name: "الاسم", phone: "الهاتف", brand: "العلامة", notes: "ملاحظات" },
        goals: ["إطلاق", "انتشار", "مبيعات", "إعادة هوية", "تعاون مستمر"],
        needs: ["ريلز", "سوشيال ميديا", "تصميم", "تصوير", "إعلانات", "هوية تجارية", "محتوى", "موقع إلكتروني", "إدارة التفاعل", "تقارير"],
        where: ["إنستجرام", "فيسبوك", "تيك توك", "سناب شات", "لينكدإن", "موقع إلكتروني"],
        budgets: ["أقل من 20 ألف", "20 – 50 ألف", "50 – 100 ألف", "أكثر من 100 ألف"],
        name: "اسمك",
        phone: "رقم الهاتف",
        brand: "اسم العلامة",
        notes: "تفاصيل أخرى؟",
        back: "رجوع",
        next: "التالي",
        send: "إرسال",
        sending: "جارٍ الإرسال…",
        doneTitle: "وصلنا ملخص مشروعك.",
        doneBody: "شكرًا لك. سنتواصل معك خلال 24 ساعة.",
        error: "تعذّر الإرسال. يُرجى المحاولة مرة أخرى، أو التواصل معنا عبر واتساب.",
      },
    },
    footer: {
      line: "وكالة تسويق إبداعي",
      rights: "كل الحقوق محفوظة.",
      tagline: "لا نُصلح تسويقك. نمنحه Restart.",
      follow: "تابع Restart",
    },
    float: { whatsapp: "واتساب" },
  },
};
