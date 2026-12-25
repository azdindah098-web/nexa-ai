export type Locale = "ar" | "en";

export interface Product {
  code: string;
  name: string;
  what: string;
  phase: 1 | 2;
}

export interface Service {
  code: string;
  name: string;
  what: string;
  output: string;
  priceMain: string;
  priceUnit: string;
}

export interface Content {
  lang: Locale;
  dir: "rtl" | "ltr";
  brand: string;
  tagline: string;
  nav: { home: string; products: string; pricing: string; contact: string; switchLabel: string; switchHref: string };
  contact: { title: string; sub: string; emailLabel: string; email: string; emailNote: string; formTitle: string; name: string; emailField: string; message: string; send: string; sending: string; ok: string; err: string; note: string };
  labels: { output: string; testPrice: string; currency: string };
  home: {
    eyebrow: string;
    title: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statusTitle: string;
    statusLines: string[];
    servicesTitle: string;
    servicesSub: string;
    services: Service[];
    howTitle: string;
    steps: { n: string; title: string; text: string }[];
    productsTitle: string;
    productsSub: string;
    productsCta: string;
    honestyTitle: string;
    honestyLines: string[];
  };
  products: {
    title: string;
    sub: string;
    phase1: string;
    phase2: string;
    items: Product[];
    noteTitle: string;
    note: string;
  };
  pricing: {
    title: string;
    sub: string;
    includes: string;
    offers: { name: string; priceMain: string; unit: string; what: string; bullets: string[] }[];
    notesTitle: string;
    notes: string[];
    limitsTitle: string;
    limits: string[];
  };
  footer: { status: string; note: string };
}

const ar: Content = {
  lang: "ar",
  dir: "rtl",
  brand: "NEXA AI",
  tagline: "Your AI Workforce",
  nav: { home: "الرئيسية", products: "المنتجات", pricing: "الأثمنة", contact: "تواصل", switchLabel: "EN", switchHref: "/en" },
  labels: { output: "المخرَج", testPrice: "الثمن التجريبي", currency: "دولار" },
  contact: {
    title: "تواصل",
    sub: "وصف لينا المهمة اللي عندك، وكنجاوبك داخل 48 ساعة.",
    emailLabel: "البريد الإلكتروني",
    email: "azdindah098@gmail.com",
    emailNote: "كنجاوبو من نفس العنوان داخل 48 ساعة، من الاثنين للجمعة.",
    formTitle: "ولا صيفط رسالة من هنا",
    name: "الاسم",
    emailField: "البريد ديالك",
    message: "المهمة أو السؤال",
    send: "صيفط الرسالة",
    sending: "كنصيفط...",
    ok: "وصلت الرسالة. غادي نجاوبك داخل 48 ساعة.",
    err: "ما وصلاتش الرسالة. عاود المحاولة، ولا صيفط بريد مباشر للعنوان اللي فوق.",
    note: "الرسالة كتوصل مباشرة للبريد ديال الشركة عبر خدمة Web3Forms المجانية. ما كنجمعوش بيانات زايدة.",
  },

  home: {
    eyebrow: "NEXA AI — فريق ذكاء اصطناعي للشركات والأفراد",
    title: "خدمات ذكاء اصطناعي كتنجز المهمة، ماشي غير اقتراحات",
    sub: "كناخدو مهمة واضحة (مستند، بيانات، أو عملية متكررة)، وكنسلمو مخرَج جاهز للاستعمال. النطاق والثمن كيتحددو قبل ما نبداو.",
    ctaPrimary: "شوف الخدمات",
    ctaSecondary: "شوف الأثمنة",
    statusTitle: "الوضع الحالي",
    statusLines: [
      "المرحلة 1: التأسيس. الموقع هو أول مُخرَج، والخدمات كتبدا وحدة بوحدة.",
      "ما كاين حتى عميل مسجل ولا خدمة متباعة حتى دابا. هاد الصفحة كتوضح شنو كاين وشنو مازال.",
    ],
    servicesTitle: "الخدمات الأولى",
    servicesSub: "ثلاثة خدمات كتبدا بها الشركة. كل وحدة عندها مخرَج محدد وثمن تجريبي.",
    services: [
      {
        code: "DOCS",
        name: "NEXA DOCS",
        what: "كتابة وتحرير المستندات: عقود، عروض، سياسات، ومحتوى تقني.",
        output: "مستند نهائي بصيغة قابلة للتعديل، مع نسخة PDF.",
        priceMain: "150–400", priceUnit: "دولار للمشروع",
      },
      {
        code: "DATA",
        name: "NEXA DATA",
        what: "تحويل ملفات وبيانات مبعثرة إلى جدول نظيف قابل للاستعمال.",
        output: "ملف Excel أو CSV منظم، مع تقرير قصير على الأخطاء والافتراضات.",
        priceMain: "150–500", priceUnit: "دولار للمشروع",
      },
      {
        code: "AUTOMATION",
        name: "NEXA AUTOMATION",
        what: "ربط الأدوات اللي كتستعملها باش عملية متكررة تولي كتدار بوحدها.",
        output: "سير عمل شغال، مع دليل تشغيل واختبار على حالة حقيقية.",
        priceMain: "300–1000", priceUnit: "دولار للمشروع",
      },
    ],
    howTitle: "كيفاش كتخدم الخدمة",
    steps: [
      { n: "1", title: "وصف المهمة", text: "كتوصف لينا المهمة والملفات اللي عندك. كنقولو واش كنقدرو ننجزوها." },
      { n: "2", title: "نطاق العمل والثمن", text: "كنكتبو نطاق واضح: شنو داخل، شنو خارج، الثمن، والمدة. كتوافق عليه قبل البداية." },
      { n: "3", title: "التنفيذ والمراجعة", text: "كنخدم على المهمة، وكنعطيك نسخة للمراجعة قبل التسليم النهائي." },
      { n: "4", title: "التسليم", text: "كتوصلك الملفات النهائية ودليل الاستعمال. أي تعديل داخل النطاق كيتدار." },
    ],
    productsTitle: "المنتجات",
    productsSub: "المرحلة 1 هي الخدمات الثلاثة اللي فوق. الباقي مبرمج لمرحلة 2 ومازال ما تبداش.",
    productsCta: "شوف لائحة المنتجات",
    honestyTitle: "شنو ما كنديروش",
    honestyLines: [
      "ما كنوعدوش بنتائج ما تحققاتش: كل رقم فهاد الموقع إما ثمن تجريبي معلن، ولا حالة حقيقية للخدمة.",
      "ما كنقبلوش مشروع خارج قدرة الشركة على التنفيذ، حتى إلا كان الثمن مناسب.",
      "ما كنسجلوش بيانات العملاء بلا حاجة، وما كنخزّنوش مفاتيح ولا أسرار فالمستودعات العمومية.",
    ],
  },
  products: {
    title: "المنتجات",
    sub: "اثنا عشر منتج. ثلاثة منهم فمرحلة 1، والتسعة الباقية فمرحلة 2. الحالة كتبين واش المنتج كاين ولا مازال.",
    phase1: "المرحلة 1 — قيد البناء",
    phase2: "المرحلة 2 — مازال ما تبداش",
    items: [
      { code: "DOCS", name: "NEXA DOCS", what: "كتابة وتحرير المستندات والعقود والعروض.", phase: 1 },
      { code: "DATA", name: "NEXA DATA", what: "تنظيف وتحويل البيانات والملفات إلى جداول قابلة للاستعمال.", phase: 1 },
      { code: "AUTOMATION", name: "NEXA AUTOMATION", what: "أتمتة العمليات المتكررة وربط الأدوات.", phase: 1 },
      { code: "WRITER", name: "NEXA WRITER", what: "كتابة وتحرير النصوص الطويلة والقصيرة.", phase: 2 },
      { code: "PDF", name: "NEXA PDF", what: "معالجة ملفات PDF: دمج، تقسيم، استخراج، وتعبئة.", phase: 2 },
      { code: "INVOICE", name: "NEXA INVOICE", what: "إنشاء الفواتير وتتبعها.", phase: 2 },
      { code: "TRANSLATE", name: "NEXA TRANSLATE", what: "الترجمة بين اللغات مع الحفاظ على المصطلحات.", phase: 2 },
      { code: "CHAT", name: "NEXA CHAT", what: "مساعد ذكاء اصطناعي للمحادثة اليومية.", phase: 2 },
      { code: "SUPPORT", name: "NEXA SUPPORT", what: "مساعد خدمة العملاء على قنوات الشركة.", phase: 2 },
      { code: "RESEARCH", name: "NEXA RESEARCH", what: "بحث وتحليل بمصادر موثقة.", phase: 2 },
      { code: "AGENTS", name: "NEXA AGENTS", what: "إنشاء وإدارة وكلاء ذكاء اصطناعي بمهام وصلاحيات.", phase: 2 },
      { code: "CODE", name: "NEXA CODE", what: "مساعد البرمجة ومراجعة الكود.", phase: 2 },
    ],
    noteTitle: "ملاحظة صريحة",
    note: "المنتجات ديال المرحلة 2 ما تبداوش. ما كاين حتى زر كيدير حاجة فهاد الموقع دابا: الصفحات معلوماتية، والطلب كيتم بالتواصل المباشر حتى يتوجد النظام.",
  },
  pricing: {
    title: "الأثمنة",
    sub: "هاد الأثمنة تجريبية، كتبين النطاق اللي كنا كنخدمو به دابا. الثمن النهائي كيتحدد بعد نطاق العمل.",
    includes: "كل مشروع كيشمل",
    offers: [
      {
        name: "NEXA DOCS",
        priceMain: "150–400",
        unit: "دولار / للمشروع",
        what: "مستندات، عقود، عروض، وسياسات.",
        bullets: ["نسخة قابلة للتعديل + PDF", "جولة مراجعة واحدة", "تسليم حسب حجم المستند"],
      },
      {
        name: "NEXA DATA",
        priceMain: "150–500",
        unit: "دولار / للمشروع",
        what: "تنظيف وتحويل البيانات إلى جداول.",
        bullets: ["ملف Excel/CSV منظم", "تقرير على الأخطاء والافتراضات", "اختبار على عينة قبل التسليم"],
      },
      {
        name: "NEXA AUTOMATION",
        priceMain: "300–1000",
        unit: "دولار / للمشروع",
        what: "أتمتة عملية متكررة وربط الأدوات.",
        bullets: ["سير عمل شغال", "دليل تشغيل", "اختبار على حالة حقيقية"],
      },
    ],
    notesTitle: "قبل ما تحجز",
    notes: [
      "الثمن تجريبي وماشي ضمانة: كيتحدد بعد ما نفهمو المهمة ونكتبو نطاق العمل.",
      "الدفع ماشي مفعّل دابا: الشركة مازال ما عندها حساب بنكي، والفاتورة كتتم بالتواصل المباشر.",
      "ما كنقبلوش مشروع إلا كان نطاقو ومخاطرو داخل قدرة الشركة.",
    ],
    limitsTitle: "حدود الخدمة",
    limits: [
      "ما كنضمنوش نتائج تجارية (مبيعات، ترتيب فجوجل، نمو).",
      "ما كنقدموش استشارة قانونية ولا محاسبية معتمدة.",
      "كل مخرَج كيتعاود مراجعته من طرفك قبل ما يتستعمل.",
    ],
  },
  footer: {
    status: "المرحلة 1 — تأسيس. الموقع معلوماتي، والطلب كيتم بالتواصل المباشر.",
    note: "NEXA AI — Your AI Workforce",
  },
};

const en: Content = {
  lang: "en",
  dir: "ltr",
  brand: "NEXA AI",
  tagline: "Your AI Workforce",
  nav: { home: "Home", products: "Products", pricing: "Pricing", contact: "Contact", switchLabel: "AR", switchHref: "/" },
  labels: { output: "Output", testPrice: "Test price", currency: "$" },
  contact: {
    title: "Contact",
    sub: "Describe the task you have and we answer within 48 hours.",
    emailLabel: "Email",
    email: "azdindah098@gmail.com",
    emailNote: "We reply from the same address within 48 hours, Monday to Friday.",
    formTitle: "Or send a message from here",
    name: "Name",
    emailField: "Your email",
    message: "The task or the question",
    send: "Send message",
    sending: "Sending...",
    ok: "Message received. We answer within 48 hours.",
    err: "The message did not go through. Try again, or email the address above directly.",
    note: "Messages go straight to the company inbox through Web3Forms, a free service. We do not collect extra data.",
  },

  home: {
    eyebrow: "NEXA AI — an AI workforce for companies and individuals",
    title: "AI services that finish the job, not just suggest it",
    sub: "You bring a clear task: a document, a data set, or a repeated process. We deliver a finished output. Scope and price are agreed before any work starts.",
    ctaPrimary: "See the services",
    ctaSecondary: "See pricing",
    statusTitle: "Current status",
    statusLines: [
      "Phase 1: foundation. This site is the first deliverable; services start one at a time.",
      "There are no customers and nothing has been sold yet. This page states what exists and what does not.",
    ],
    servicesTitle: "The first services",
    servicesSub: "Three services the company starts with. Each has a defined output and a test price.",
    services: [
      {
        code: "DOCS",
        name: "NEXA DOCS",
        what: "Writing and editing documents: contracts, proposals, policies, technical content.",
        output: "A final editable file plus a PDF.",
        priceMain: "$150–400", priceUnit: "per project",
      },
      {
        code: "DATA",
        name: "NEXA DATA",
        what: "Turning scattered files and data into a clean, usable table.",
        output: "An organised Excel or CSV file with a short note on errors and assumptions.",
        priceMain: "$150–500", priceUnit: "per project",
      },
      {
        code: "AUTOMATION",
        name: "NEXA AUTOMATION",
        what: "Connecting the tools you already use so a repeated process runs on its own.",
        output: "A working workflow with a runbook and a test on a real case.",
        priceMain: "$300–1000", priceUnit: "per project",
      },
    ],
    howTitle: "How a project runs",
    steps: [
      { n: "1", title: "Describe the task", text: "You describe the task and the files you have. We say whether we can do it." },
      { n: "2", title: "Scope and price", text: "We write a clear scope: what is in, what is out, the price and the timeline. You approve it first." },
      { n: "3", title: "Build and review", text: "We do the work and send a version for review before final delivery." },
      { n: "4", title: "Delivery", text: "You get the final files and a short runbook. Fixes inside the scope are included." },
    ],
    productsTitle: "Products",
    productsSub: "Phase 1 is the three services above. The rest is planned for phase 2 and has not started.",
    productsCta: "See the product list",
    honestyTitle: "What we do not do",
    honestyLines: [
      "No promised outcomes: every number on this site is either a published test price or a stated status.",
      "We do not take a project beyond what the company can actually deliver, even when the price is attractive.",
      "We do not store customer data without need, and no secrets or API keys go into public repositories.",
    ],
  },
  products: {
    title: "Products",
    sub: "Twelve products. Three are in phase 1; nine are planned for phase 2. The status says whether a product exists today.",
    phase1: "Phase 1 — in progress",
    phase2: "Phase 2 — not started",
    items: [
      { code: "DOCS", name: "NEXA DOCS", what: "Writing and editing documents, contracts and proposals.", phase: 1 },
      { code: "DATA", name: "NEXA DATA", what: "Cleaning and converting data and files into usable tables.", phase: 1 },
      { code: "AUTOMATION", name: "NEXA AUTOMATION", what: "Automating repeated processes and connecting tools.", phase: 1 },
      { code: "WRITER", name: "NEXA WRITER", what: "Writing and editing long and short text.", phase: 2 },
      { code: "PDF", name: "NEXA PDF", what: "Working with PDFs: merge, split, extract, fill.", phase: 2 },
      { code: "INVOICE", name: "NEXA INVOICE", what: "Creating and tracking invoices.", phase: 2 },
      { code: "TRANSLATE", name: "NEXA TRANSLATE", what: "Translation between languages with consistent terminology.", phase: 2 },
      { code: "CHAT", name: "NEXA CHAT", what: "An AI assistant for everyday conversation.", phase: 2 },
      { code: "SUPPORT", name: "NEXA SUPPORT", what: "A customer-support assistant on the company's channels.", phase: 2 },
      { code: "RESEARCH", name: "NEXA RESEARCH", what: "Research and analysis with cited sources.", phase: 2 },
      { code: "AGENTS", name: "NEXA AGENTS", what: "Building and running AI agents with tasks and permissions.", phase: 2 },
      { code: "CODE", name: "NEXA CODE", what: "A programming assistant and code reviewer.", phase: 2 },
    ],
    noteTitle: "Plain note",
    note: "Phase 2 products have not started. No button on this site performs an action yet: the pages are informational, and requests go through direct contact until the ordering system exists.",
  },
  pricing: {
    title: "Pricing",
    sub: "These are test prices showing the range we work with today. The final price is set after the scope is written.",
    includes: "Every project includes",
    offers: [
      {
        name: "NEXA DOCS",
        priceMain: "$150–400",
        unit: "per project",
        what: "Documents, contracts, proposals and policies.",
        bullets: ["Editable file + PDF", "One review round", "Delivery by document size"],
      },
      {
        name: "NEXA DATA",
        priceMain: "$150–500",
        unit: "per project",
        what: "Cleaning and converting data into tables.",
        bullets: ["Organised Excel/CSV file", "Note on errors and assumptions", "Tested on a sample first"],
      },
      {
        name: "NEXA AUTOMATION",
        priceMain: "$300–1000",
        unit: "per project",
        what: "Automating a repeated process and connecting tools.",
        bullets: ["A working workflow", "A runbook", "Tested on a real case"],
      },
    ],
    notesTitle: "Before you book",
    notes: [
      "The price is a test price, not a guarantee: it is set once we understand the task and write the scope.",
      "Payment is not enabled yet: the company has no bank account, and invoicing is handled by direct contact for now.",
      "We do not accept a project whose scope or risk is beyond what the company can deliver.",
    ],
    limitsTitle: "Service limits",
    limits: [
      "We do not guarantee commercial outcomes (sales, rankings, growth).",
      "We do not provide certified legal or accounting advice.",
      "Every output is reviewed by you before it is used.",
    ],
  },
  footer: {
    status: "Phase 1 — foundation. The site is informational; requests go through direct contact.",
    note: "NEXA AI — Your AI Workforce",
  },
};

export const content: Record<Locale, Content> = { ar, en };
