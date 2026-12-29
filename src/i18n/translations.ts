import type { Locale } from '../config/site';

export interface TranslationDict {
  nav: {
    home: string;
    news: string;
    guides: string;
    blog: string;
    services: string;
    about: string;
    contact: string;
    publishWithUs: string;
  };
  eyebrows: {
    dailyDispatch: string;
    featuredGuides: string;
    coverageDesks: string;
    dailyBlog: string;
    services: string;
    workflow: string;
    officePartnerships: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    leadStoryLabel: string;
    readArticle: string;
  };
  sections: {
    latestNewsTitle: string;
    latestNewsSub: string;
    viewAllNews: string;
    guidesTitle: string;
    guidesSub: string;
    viewAllGuides: string;
    desksTitle: string;
    desksSub: string;
    blogTitle: string;
    blogSub: string;
    viewAllBlog: string;
    servicesTitle: string;
    servicesSub: string;
    workflowTitle: string;
    workflowSub: string;
    newsletterTitle: string;
    newsletterSub: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSuccess: string;
    ctaBandTitle: string;
    ctaBandSub: string;
    ctaBandBtn: string;
  };
  desks: Array<{ title: string; desc: string; category: string }>;
  serviceCards: Array<{ title: string; badge: string; desc: string; href: string; cta: string }>;
  workflowSteps: Array<{ step: string; title: string; desc: string }>;
  post: {
    toc: string;
    share: string;
    copyLink: string;
    copied: string;
    related: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    fallbackNotice: string;
    minRead: string;
  };
  filters: {
    all: string;
    searchPlaceholder: string;
    noResults: string;
  };
  footer: {
    tagline: string;
    publication: string;
    partnerships: string;
    legal: string;
    editorialPolicy: string;
    privacy: string;
    terms: string;
    disclaimer: string;
    guestPosts: string;
    linkInsertions: string;
    seoServices: string;
    rights: string;
  };
  common: {
    themeToggle: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    whatsappCta: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  en: {
    nav: {
      home: 'Home',
      news: 'News',
      guides: 'Guides',
      blog: 'Blog',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      publishWithUs: 'Publish With Us',
    },
    eyebrows: {
      dailyDispatch: 'DAILY DISPATCH',
      featuredGuides: 'EVERGREEN PLAYBOOKS',
      coverageDesks: 'COVERAGE DESKS',
      dailyBlog: 'DAILY EDITORIAL',
      services: 'PARTNERSHIPS & GROWTH',
      workflow: 'WORKFLOW',
      officePartnerships: 'OFFICE & PARTNERSHIPS',
    },
    hero: {
      headline: 'Websites Built to Rank. Ads & Authority Built to Scale.',
      subheadline:
        'Full-stack web development, technical SEO that ranks, Meta & Google Ads, editorial guest posts, and contextual link insertions—powered by Nuvora AI & growth intelligence.',
      ctaPrimary: 'Explore Services',
      ctaSecondary: 'Work With Us',
      leadStoryLabel: 'Featured Lead Story',
      readArticle: 'Read full story',
    },
    sections: {
      latestNewsTitle: 'Latest AI & Search Briefings',
      latestNewsSub: 'Fast, verified dispatches on AI search updates, model pricing, and platform shifts.',
      viewAllNews: 'All News',
      guidesTitle: 'In-Depth Guides & Playbooks',
      guidesSub: 'Step-by-step frameworks tested on real domains and production workflows.',
      viewAllGuides: 'All Guides',
      desksTitle: '5 Core Coverage Desks',
      desksSub: 'Focused editorial verticals built for practical adoption and organic search authority.',
      blogTitle: 'Daily Blog & Tool Breakdowns',
      blogSub: 'Practical comparisons, SaaS stacks, and automation workflows published regularly.',
      viewAllBlog: 'Full Archive',
      servicesTitle: 'Full-Stack Growth & Digital Marketing Services',
      servicesSub:
        'Custom SEO-first web development, technical SEO rankings, Meta & Google Ads, editorial guest posts, and contextual link insertions.',
      workflowTitle: 'How Editorial Partnerships Work',
      workflowSub: 'A straightforward 4-step process with strict quality review and fast turnaround.',
      newsletterTitle: 'Get the Weekly Nuvora Dispatch',
      newsletterSub: 'One concise email covering top AI tools, search algorithm shifts, and practical growth tactics.',
      newsletterPlaceholder: 'you@company.com',
      newsletterButton: 'Subscribe',
      newsletterSuccess: 'Thanks! You are subscribed to the Nuvora Dispatch.',
      ctaBandTitle: 'Ready to Build, Rank & Scale Traffic?',
      ctaBandSub:
        'Launch a high-ranking website, Meta & Google Ads campaign, guest post placement, or technical SEO sprint with Nuvora.',
      ctaBandBtn: 'Start an Inquiry',
    },
    desks: [
      { title: 'AI Tools', desc: 'Hands-on testing of copilots, agents, and research assistants.', category: 'AI Tools' },
      { title: 'SEO & Growth', desc: 'Technical audits, schema, and AI-search citability.', category: 'SEO & Growth' },
      { title: 'SaaS & Software', desc: 'Lean productivity stacks and vendor comparisons.', category: 'SaaS & Software' },
      { title: 'Automation', desc: 'Repeatable workflows connecting APIs and LLM pipelines.', category: 'Automation' },
      { title: 'Tech News', desc: 'Concise briefings on search, pricing, and industry shifts.', category: 'Tech News' },
    ],
    serviceCards: [
      {
        title: 'Guest Posting (Write for Us)',
        badge: 'Editorial',
        desc: 'Publish high-value, human-edited thought leadership with contextual brand visibility on Nuvora.',
        href: '/services/guest-posts/',
        cta: 'View Guidelines',
      },
      {
        title: 'Link Insertions (Niche Edits)',
        badge: 'Contextual',
        desc: 'Place relevant, editorial-approved references inside existing indexed guides and resource posts.',
        href: '/services/link-insertions/',
        cta: 'Browse Inventory',
      },
      {
        title: 'SEO & Content Strategy',
        badge: 'Rankings',
        desc: 'Technical SEO audits, topic clusters, domain migration, and search-ready content briefs.',
        href: '/services/seo/',
        cta: 'Explore Services',
      },
      {
        title: 'Web Development & Ranking Sites',
        badge: 'Engineering',
        desc: 'Fast, Core-Web-Vitals-tuned Astro & Next.js websites architected from day one to rank on Google & AI search.',
        href: '/services/web-development/',
        cta: 'Build & Rank',
      },
      {
        title: 'Meta Ads, Google Ads & Digital Marketing',
        badge: 'Paid Growth',
        desc: 'Full-funnel Meta Ads, Google Search & Performance Max campaigns, retargeting, and CRO landing pages.',
        href: '/services/digital-marketing/',
        cta: 'Scale Campaigns',
      },
    ],
    workflowSteps: [
      { step: '01', title: 'Share Your Goal', desc: 'Send your target URL, topic, or SEO audit scope via our contact form or WhatsApp.' },
      { step: '02', title: 'Editorial Review', desc: 'We verify topical fit, anchor relevance, and technical requirements within 24 hours.' },
      { step: '03', title: 'Draft & Placement', desc: 'Our editors refine formatting, schema markup, and internal links for maximum authority.' },
      { step: '04', title: 'Live & Indexed', desc: 'Receive your live URL, sitemap confirmation, and transparent performance notes.' },
    ],
    post: {
      toc: 'On this page',
      share: 'Share article',
      copyLink: 'Copy link',
      copied: 'Copied!',
      related: 'Related Reading',
      ctaTitle: 'Want to feature your brand or guide on Nuvora?',
      ctaDesc: 'We accept high-quality guest contributions, contextual link insertions, and SEO growth partnerships.',
      ctaBtn: 'View Partnership Options',
      fallbackNotice: 'This article is currently presented in English while our localized edition is being prepared.',
      minRead: 'read',
    },
    filters: {
      all: 'All',
      searchPlaceholder: 'Search articles, guides, or topics...',
      noResults: 'No matching articles found. Try clearing your search or switching categories.',
    },
    footer: {
      tagline: 'Independent AI, technology, and search growth publication.',
      publication: 'Publication',
      partnerships: 'Partnerships',
      legal: 'Trust & Legal',
      editorialPolicy: 'Editorial Policy',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      disclaimer: 'Disclosure & Disclaimer',
      guestPosts: 'Guest Posting',
      linkInsertions: 'Link Insertions',
      seoServices: 'SEO Services',
      rights: 'All rights reserved.',
    },
    common: {
      themeToggle: 'Toggle dark mode',
      languageLabel: 'Language',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      whatsappCta: 'Chat on WhatsApp',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      news: 'Noticias',
      guides: 'Guías',
      blog: 'Blog',
      services: 'Servicios',
      about: 'Nosotros',
      contact: 'Contacto',
      publishWithUs: 'Publica con nosotros',
    },
    eyebrows: {
      dailyDispatch: 'BOLETÍN DIARIO',
      featuredGuides: 'GUÍAS PERENNES',
      coverageDesks: 'ÁREAS EDITORIALES',
      dailyBlog: 'BLOG DIARIO',
      services: 'ALIANZAS Y CRECIMIENTO',
      workflow: 'PROCESO',
      officePartnerships: 'OFICINA Y ALIANZAS',
    },
    hero: {
      headline: 'Inteligencia Independiente en IA, Software y Crecimiento SEO.',
      subheadline:
        'Evaluaciones diarias de herramientas de IA, guías técnicas de SEO y alianzas editoriales diseñadas para fundadores, especialistas en marketing y equipos modernos.',
      ctaPrimary: 'Explorar Guías',
      ctaSecondary: 'Trabaja con nosotros',
      leadStoryLabel: 'Historia Destacada',
      readArticle: 'Leer artículo completo',
    },
    sections: {
      latestNewsTitle: 'Últimas Noticias de IA y Búsqueda',
      latestNewsSub: 'Resúmenes verificados sobre actualizaciones de búsqueda, precios de modelos y cambios del sector.',
      viewAllNews: 'Todas las Noticias',
      guidesTitle: 'Guías y Playbooks en Profundidad',
      guidesSub: 'Metodologías paso a paso probadas en dominios reales y flujos de producción.',
      viewAllGuides: 'Todas las Guías',
      desksTitle: '5 Mesas Editoriales Principales',
      desksSub: 'Verticales enfocadas en adopción práctica y autoridad orgánica en buscadores.',
      blogTitle: 'Blog Diario y Análisis de Herramientas',
      blogSub: 'Comparativas prácticas, stacks SaaS y flujos de automatización.',
      viewAllBlog: 'Archivo Completo',
      servicesTitle: 'Alianzas con Nuvora',
      servicesSub: 'Artículos de invitado, inserciones contextuales de enlaces y auditorías SEO técnicas.',
      workflowTitle: 'Cómo Funcionan las Alianzas',
      workflowSub: 'Un proceso claro en 4 pasos con revisión editorial estricta y entrega rápida.',
      newsletterTitle: 'Recibe el Boletín Semanal de Nuvora',
      newsletterSub: 'Un correo conciso con las mejores herramientas de IA, cambios en buscadores y tácticas de crecimiento.',
      newsletterPlaceholder: 'tu@empresa.com',
      newsletterButton: 'Suscribirse',
      newsletterSuccess: '¡Gracias! Te has suscrito al boletín de Nuvora.',
      ctaBandTitle: '¿Listo para Publicar o Escalar tu Tráfico Orgánico?',
      ctaBandSub: 'Reserva un guest post, una inserción contextual o una auditoría SEO con nuestro equipo editorial.',
      ctaBandBtn: 'Iniciar Consulta',
    },
    desks: [
      { title: 'Herramientas IA', desc: 'Pruebas reales de copilotos, agentes y asistentes.', category: 'AI Tools' },
      { title: 'SEO y Crecimiento', desc: 'Auditorías técnicas, schema y visibilidad en IA.', category: 'SEO & Growth' },
      { title: 'SaaS y Software', desc: 'Stacks de productividad y comparativas de software.', category: 'SaaS & Software' },
      { title: 'Automatización', desc: 'Flujos repetibles conectando APIs y modelos LLM.', category: 'Automation' },
      { title: 'Noticias Tech', desc: 'Resúmenes concisos sobre búsqueda y mercado.', category: 'Tech News' },
    ],
    serviceCards: [
      {
        title: 'Guest Posting (Escribe para nosotros)',
        badge: 'Editorial',
        desc: 'Publica contenido de liderazgo editorial revisado por humanos con visibilidad contextual.',
        href: '/services/guest-posts/',
        cta: 'Ver Directrices',
      },
      {
        title: 'Inserciones de Enlaces (Niche Edits)',
        badge: 'Contextual',
        desc: 'Coloca referencias relevantes dentro de guías ya indexadas y artículos de recursos.',
        href: '/services/link-insertions/',
        cta: 'Ver Inventario',
      },
      {
        title: 'Estrategia SEO y Contenidos',
        badge: 'Crecimiento',
        desc: 'Auditorías técnicas, clústeres temáticos, migración de dominios y briefs SEO.',
        href: '/services/seo/',
        cta: 'Explorar Servicios',
      },
    ],
    workflowSteps: [
      { step: '01', title: 'Comparte tu Objetivo', desc: 'Envía tu URL, tema o alcance SEO mediante nuestro formulario o WhatsApp.' },
      { step: '02', title: 'Revisión Editorial', desc: 'Verificamos relevancia temática y requisitos técnicos en menos de 24 horas.' },
      { step: '03', title: 'Redacción y Ubicación', desc: 'Optimizamos formato, datos estructurados y enlazado interno.' },
      { step: '04', title: 'Publicado e Indexado', desc: 'Recibe tu enlace en vivo, confirmación en sitemap y reporte transparente.' },
    ],
    post: {
      toc: 'En esta página',
      share: 'Compartir artículo',
      copyLink: 'Copiar enlace',
      copied: '¡Copiado!',
      related: 'Lecturas Relacionadas',
      ctaTitle: '¿Quieres destacar tu marca o guía en Nuvora?',
      ctaDesc: 'Aceptamos colaboraciones editoriales, inserciones de enlaces y alianzas de crecimiento SEO.',
      ctaBtn: 'Ver Opciones',
      fallbackNotice: 'Este artículo se muestra en inglés mientras preparamos la edición localizada.',
      minRead: 'lectura',
    },
    filters: {
      all: 'Todo',
      searchPlaceholder: 'Buscar artículos, guías o temas...',
      noResults: 'No se encontraron artículos. Prueba limpiar la búsqueda o cambiar de categoría.',
    },
    footer: {
      tagline: 'Publicación independiente sobre IA, tecnología y crecimiento SEO.',
      publication: 'Publicación',
      partnerships: 'Alianzas',
      legal: 'Confianza y Legal',
      editorialPolicy: 'Política Editorial',
      privacy: 'Privacidad',
      terms: 'Términos de Uso',
      disclaimer: 'Divulgación y Aviso',
      guestPosts: 'Guest Posting',
      linkInsertions: 'Inserciones de Enlaces',
      seoServices: 'Servicios SEO',
      rights: 'Todos los derechos reservados.',
    },
    common: {
      themeToggle: 'Cambiar modo oscuro',
      languageLabel: 'Idioma',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      whatsappCta: 'Chatear en WhatsApp',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      news: 'समाचार',
      guides: 'गाइड्स',
      blog: 'ब्लॉग',
      services: 'सेवाएँ',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      publishWithUs: 'हमारे साथ प्रकाशित करें',
    },
    eyebrows: {
      dailyDispatch: 'दैनिक समाचार',
      featuredGuides: 'विस्तृत प्लेबुक',
      coverageDesks: 'कवरेज डेस्क',
      dailyBlog: 'दैनिक संपादकीय',
      services: 'साझेदारी और विकास',
      workflow: 'कार्यप्रणाली',
      officePartnerships: 'कार्यालय और साझेदारी',
    },
    hero: {
      headline: 'स्वतंत्र AI, सॉफ़्टवेयर और सर्च ग्रोथ इंटेलिजेंस।',
      subheadline:
        'संस्थापकों, मार्केटर्स और आधुनिक टीमों के लिए दैनिक AI टूल समीक्षा, तकनीकी SEO प्लेबुक और विश्वसनीय संपादकीय साझेदारी।',
      ctaPrimary: 'गाइड्स देखें',
      ctaSecondary: 'हमारे साथ जुड़ें',
      leadStoryLabel: 'प्रमुख लेख',
      readArticle: 'पूरा लेख पढ़ें',
    },
    sections: {
      latestNewsTitle: 'ताज़ा AI और सर्च अपडेट्स',
      latestNewsSub: 'AI सर्च बदलाव, मॉडल प्राइसिंग और प्लेटफ़ॉर्म अपडेट्स पर सटीक जानकारी।',
      viewAllNews: 'सभी समाचार',
      guidesTitle: 'गहन गाइड्स और प्लेबुक',
      guidesSub: 'वास्तविक डोमेन और प्रोडक्शन वर्कफ़्लो पर परखी गई रणनीतियाँ।',
      viewAllGuides: 'सभी गाइड्स',
      desksTitle: '5 मुख्य संपादकीय डेस्क',
      desksSub: 'व्यावहारिक उपयोग और ऑर्गेनिक सर्च अथॉरिटी के लिए केंद्रित विषय।',
      blogTitle: 'दैनिक ब्लॉग और टूल विश्लेषण',
      blogSub: 'SaaS स्टैक, ऑटोमेशन और व्यावहारिक तुलनाएँ।',
      viewAllBlog: 'पूरा संग्रह',
      servicesTitle: 'Nuvora के साथ साझेदारी',
      servicesSub: 'गेस्ट पोस्ट, प्रासंगिक लिंक इंसर्शन और तकनीकी SEO सेवाएँ।',
      workflowTitle: 'साझेदारी कैसे काम करती है',
      workflowSub: 'सख्त गुणवत्ता समीक्षा और तेज़ डिलीवरी के साथ 4-चरणीय प्रक्रिया।',
      newsletterTitle: 'साप्ताहिक Nuvora न्यूज़लेटर प्राप्त करें',
      newsletterSub: 'शीर्ष AI टूल्स, सर्च अपडेट्स और ग्रोथ रणनीतियों का संक्षिप्त सारांश।',
      newsletterPlaceholder: 'you@company.com',
      newsletterButton: 'सदस्यता लें',
      newsletterSuccess: 'धन्यवाद! आप Nuvora डिस्पैच से जुड़ गए हैं।',
      ctaBandTitle: 'अपना ऑर्गेनिक ट्रैफ़िक बढ़ाने के लिए तैयार हैं?',
      ctaBandSub: 'गेस्ट पोस्ट, लिंक इंसर्शन या तकनीकी SEO ऑडिट के लिए हमारी टीम से संपर्क करें।',
      ctaBandBtn: 'पूछताछ शुरू करें',
    },
    desks: [
      { title: 'AI टूल्स', desc: 'कोपायलट और एजेंट्स का व्यावहारिक परीक्षण।', category: 'AI Tools' },
      { title: 'SEO और ग्रोथ', desc: 'तकनीकी ऑडिट, स्कीमा और AI सर्च।', category: 'SEO & Growth' },
      { title: 'SaaS और सॉफ़्टवेयर', desc: 'लीन प्रोडक्टिविटी स्टैक और तुलना।', category: 'SaaS & Software' },
      { title: 'ऑटोमेशन', desc: 'API और LLM पाइपलाइन वर्कफ़्लो।', category: 'Automation' },
      { title: 'टेक न्यूज़', desc: 'सर्च और उद्योग के प्रमुख बदलाव।', category: 'Tech News' },
    ],
    serviceCards: [
      {
        title: 'गेस्ट पोस्टिंग (हमारे लिए लिखें)',
        badge: 'संपादकीय',
        desc: 'उच्च-गुणवत्ता वाले लेख प्रकाशित करें और अपने ब्रांड की विश्वसनीयता बढ़ाएँ।',
        href: '/services/guest-posts/',
        cta: 'दिशानिर्देश देखें',
      },
      {
        title: 'लिंक इंसर्शन (Niche Edits)',
        badge: 'प्रासंगिक',
        desc: 'पहले से इंडेक्स्ड गाइड्स और लेखों में प्रासंगिक संदर्भ जोड़ें।',
        href: '/services/link-insertions/',
        cta: 'इन्वेंटरी देखें',
      },
      {
        title: 'SEO और कंटेंट रणनीति',
        badge: 'ग्रोथ',
        desc: 'तकनीकी SEO ऑडिट, टॉपिक क्लस्टर और डोमेन माइग्रेशन सहायता।',
        href: '/services/seo/',
        cta: 'सेवाएँ देखें',
      },
    ],
    workflowSteps: [
      { step: '01', title: 'लक्ष्य साझा करें', desc: 'फ़ॉर्म या WhatsApp द्वारा अपना URL, विषय या SEO आवश्यकता भेजें।' },
      { step: '02', title: 'संपादकीय समीक्षा', desc: 'हम 24 घंटे में विषय की उपयुक्तता और तकनीकी मानकों की जांच करते हैं।' },
      { step: '03', title: 'प्रारूप और प्रकाशन', desc: 'संपादक स्कीमा, फॉर्मेटिंग और आंतरिक लिंकिंग को अनुकूलित करते हैं।' },
      { step: '04', title: 'लाइव और इंडेक्स्ड', desc: 'लाइव URL और साइटमैप पुष्टि के साथ पारदर्शी रिपोर्ट प्राप्त करें।' },
    ],
    post: {
      toc: 'इस पृष्ठ पर',
      share: 'लेख साझा करें',
      copyLink: 'लिंक कॉपी करें',
      copied: 'कॉपी हो गया!',
      related: 'संबंधित लेख',
      ctaTitle: 'क्या आप Nuvora पर अपना ब्रांड या गाइड दिखाना चाहते हैं?',
      ctaDesc: 'हम गुणवत्तापूर्ण गेस्ट लेख, लिंक इंसर्शन और SEO साझेदारी स्वीकार करते हैं।',
      ctaBtn: 'विकल्प देखें',
      fallbackNotice: 'यह लेख फ़िलहाल अंग्रेज़ी में उपलब्ध है; स्थानीय संस्करण तैयार किया जा रहा है।',
      minRead: 'पठन',
    },
    filters: {
      all: 'सभी',
      searchPlaceholder: 'लेख, गाइड या विषय खोजें...',
      noResults: 'कोई लेख नहीं मिला। कृपया खोज बदलें या श्रेणी साफ़ करें।',
    },
    footer: {
      tagline: 'स्वतंत्र AI, तकनीक और सर्च ग्रोथ प्रकाशन।',
      publication: 'प्रकाशन',
      partnerships: 'साझेदारी',
      legal: 'विश्वास और कानूनी',
      editorialPolicy: 'संपादकीय नीति',
      privacy: 'गोपनीयता नीति',
      terms: 'उपयोग की शर्तें',
      disclaimer: 'प्रकटीकरण और अस्वीकरण',
      guestPosts: 'गेस्ट पोस्टिंग',
      linkInsertions: 'लिंक इंसर्शन',
      seoServices: 'SEO सेवाएँ',
      rights: 'सर्वाधिकार सुरक्षित।',
    },
    common: {
      themeToggle: 'डार्क मोड बदलें',
      languageLabel: 'भाषा',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
      whatsappCta: 'WhatsApp पर चैट करें',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      news: 'الأخبار',
      guides: 'الأدلة',
      blog: 'المدونة',
      services: 'الخدمات',
      about: 'من نحن',
      contact: 'اتصل بنا',
      publishWithUs: 'انشر معنا',
    },
    eyebrows: {
      dailyDispatch: 'النشرة اليومية',
      featuredGuides: 'أدلة متعمقة',
      coverageDesks: 'أقسام التغطية',
      dailyBlog: 'المقالات اليومية',
      services: 'الشراكات والنمو',
      workflow: 'آلية العمل',
      officePartnerships: 'المكتب والشراكات',
    },
    hero: {
      headline: 'معلومات مستقلة في الذكاء الاصطناعي والبرمجيات ونمو البحث.',
      subheadline:
        'تقييمات يومية لأدوات الذكاء الاصطناعي، وأدلة تحسين محركات البحث التقنية، وشراكات تحريرية عالية الموثوقية.',
      ctaPrimary: 'استكشف الأدلة',
      ctaSecondary: 'اعمل معنا',
      leadStoryLabel: 'القصة الرئيسية',
      readArticle: 'اقرأ المقال كاملاً',
    },
    sections: {
      latestNewsTitle: 'أحدث أخبار الذكاء الاصطناعي والبحث',
      latestNewsSub: 'تحديثات موثوقة وسريعة حول محركات البحث وأسعار النماذج التقنية.',
      viewAllNews: 'كل الأخبار',
      guidesTitle: 'الأدلة الشاملة وخطط العمل',
      guidesSub: 'منهجيات عملية مجربة على مواقع حقيقية وبيئات إنتاجية.',
      viewAllGuides: 'كل الأدلة',
      desksTitle: '5 أقسام تحريرية رئيسية',
      desksSub: 'تغطية متخصصة تركز على التطبيق العملي وبناء السلطة في محركات البحث.',
      blogTitle: 'المدونة اليومية وتحليل الأدوات',
      blogSub: 'مقارنات عملية وحزم SaaS وأتمتة سير العمل.',
      viewAllBlog: 'الأرشيف الكامل',
      servicesTitle: 'شراكة مع Nuvora',
      servicesSub: 'مقالات الضيوف، إدراج الروابط السياقية، وخدمات تحسين محركات البحث التقنية.',
      workflowTitle: 'كيف تعمل الشراكات التحريرية',
      workflowSub: 'عملية واضحة من 4 خطوات مع مراجعة تحريرية دقيقة وتسليم سريع.',
      newsletterTitle: 'اشترك في نشرة Nuvora الأسبوعية',
      newsletterSub: 'رسالة موجزة تغطي أبرز أدوات الذكاء الاصطناعي وتحديثات البحث وتكتيكات النمو.',
      newsletterPlaceholder: 'you@company.com',
      newsletterButton: 'اشترك الآن',
      newsletterSuccess: 'شكراً لك! تم اشتراكك في نشرة Nuvora بنجاح.',
      ctaBandTitle: 'هل أنت مستعد للنشر أو مضاعفة الزيارات العضوية؟',
      ctaBandSub: 'احجز مقال ضيف أو رابطاً سياقياً أو تدقيق SEO تقنياً مع فريقنا التحريري.',
      ctaBandBtn: 'ابدأ استفسارك',
    },
    desks: [
      { title: 'أدوات الذكاء الاصطناعي', desc: 'اختبارات عملية للمساعدات والوكلاء الأذكياء.', category: 'AI Tools' },
      { title: 'SEO والنمو', desc: 'التدقيق التقني والبيانات المهيكلة وظهور البحث.', category: 'SEO & Growth' },
      { title: 'برمجيات SaaS', desc: 'حزم الإنتاجية ومقارنات البرمجيات.', category: 'SaaS & Software' },
      { title: 'الأتمتة', desc: 'ربط واجهات البرمجة ونماذج اللغة.', category: 'Automation' },
      { title: 'أخبار التقنية', desc: 'ملخصات دقيقة حول تحديثات البحث والسوق.', category: 'Tech News' },
    ],
    serviceCards: [
      {
        title: 'نشر مقالات الضيوف',
        badge: 'تحريري',
        desc: 'انشر محتوى قيماً ومراجعاً تحريرياً لتعزيز ظهور علامتك التجارية.',
        href: '/services/guest-posts/',
        cta: 'عرض الشروط',
      },
      {
        title: 'إدراج الروابط السياقية',
        badge: 'سياقي',
        desc: 'أضف مراجع ذات صلة داخل الأدلة المفهرسة والمقالات الحالية.',
        href: '/services/link-insertions/',
        cta: 'تصفح المقالات',
      },
      {
        title: 'استراتيجية SEO والمحتوى',
        badge: 'نمو',
        desc: 'تدقيق تقني وبناء مجموعات المواضيع وخطط ترحيل النطاقات.',
        href: '/services/seo/',
        cta: 'استكشف الخدمات',
      },
    ],
    workflowSteps: [
      { step: '01', title: 'شارك هدفك', desc: 'أرسل الرابط أو الموضوع أو نطاق التدقيق عبر النموذج أو واتساب.' },
      { step: '02', title: 'المراجعة التحريرية', desc: 'نتحقق من الملاءمة الموضوعية والمتطلبات التقنية خلال 24 ساعة.' },
      { step: '03', title: 'الإعداد والنشر', desc: 'نحسن التنسيق والبيانات المهيكلة والروابط الداخلية.' },
      { step: '04', title: 'مباشر ومفهرس', desc: 'استلم الرابط المباشر وتأكيد خريطة الموقع بشفافية تامة.' },
    ],
    post: {
      toc: 'في هذه الصفحة',
      share: 'مشاركة المقال',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ!',
      related: 'مقالات ذات صلة',
      ctaTitle: 'هل ترغب في إبراز علامتك التجارية على Nuvora؟',
      ctaDesc: 'نرحب بمساهمات الضيوف عالية الجودة وإدراج الروابط وشراكات النمو.',
      ctaBtn: 'عرض خيارات الشراكة',
      fallbackNotice: 'يُعرض هذا المقال حالياً باللغة الإنجليزية ريثما يتم إعداد النسخة المترجمة.',
      minRead: 'قراءة',
    },
    filters: {
      all: 'الكل',
      searchPlaceholder: 'ابحث في المقالات والأدلة...',
      noResults: 'لم يتم العثور على نتائج مطابقة. جرب مسح البحث أو تغيير القسم.',
    },
    footer: {
      tagline: 'منصة مستقلة للذكاء الاصطناعي والتقنية ونمو محركات البحث.',
      publication: 'النشر',
      partnerships: 'الشراكات',
      legal: 'الثقة والقانون',
      editorialPolicy: 'السياسة التحريرية',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      disclaimer: 'الإفصاح وإخلاء المسؤولية',
      guestPosts: 'مقالات الضيوف',
      linkInsertions: 'إدراج الروابط',
      seoServices: 'خدمات SEO',
      rights: 'جميع الحقوق محفوظة.',
    },
    common: {
      themeToggle: 'تبديل الوضع الداكن',
      languageLabel: 'اللغة',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      whatsappCta: 'تواصل عبر واتساب',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      news: 'Actualités',
      guides: 'Guides',
      blog: 'Blog',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
      publishWithUs: 'Publier avec nous',
    },
    eyebrows: {
      dailyDispatch: 'ÉDITION QUOTIDIENNE',
      featuredGuides: 'GUIDES DE RÉFÉRENCE',
      coverageDesks: 'RUBRIQUES',
      dailyBlog: 'BLOG QUOTIDIEN',
      services: 'PARTENARIATS & CROISSANCE',
      workflow: 'PROCESSUS',
      officePartnerships: 'BUREAU & PARTENARIATS',
    },
    hero: {
      headline: 'Intelligence Indépendante en IA, Logiciels et Croissance SEO.',
      subheadline:
        'Analyses quotidiennes d’outils IA, guides SEO techniques et partenariats éditoriaux pour fondateurs, marketeurs et équipes produit.',
      ctaPrimary: 'Explorer les Guides',
      ctaSecondary: 'Travailler avec nous',
      leadStoryLabel: 'À la Une',
      readArticle: 'Lire l’article complet',
    },
    sections: {
      latestNewsTitle: 'Dernières Actualités IA & Search',
      latestNewsSub: 'Brèves vérifiées sur les mises à jour de recherche, tarifs et plateformes.',
      viewAllNews: 'Toutes les Actualités',
      guidesTitle: 'Guides & Playbooks Approfondis',
      guidesSub: 'Méthodes éprouvées étape par étape sur des domaines réels.',
      viewAllGuides: 'Tous les Guides',
      desksTitle: '5 Pôles Éditoriaux',
      desksSub: 'Des verticales ciblées pour l’adoption pratique et l’autorité organique.',
      blogTitle: 'Blog Quotidien & Analyses',
      blogSub: 'Comparatifs concrets, stacks SaaS et workflows d’automatisation.',
      viewAllBlog: 'Archives Complètes',
      servicesTitle: 'Devenir Partenaire de Nuvora',
      servicesSub: 'Articles invités, insertions de liens contextuelles et audits SEO techniques.',
      workflowTitle: 'Comment Fonctionnent nos Partenariats',
      workflowSub: 'Un processus simple en 4 étapes avec relecture rigoureuse et délai rapide.',
      newsletterTitle: 'Recevez la Lettre Hebdomadaire Nuvora',
      newsletterSub: 'Un condensé des meilleurs outils IA, évolutions SEO et tactiques de croissance.',
      newsletterPlaceholder: 'vous@entreprise.com',
      newsletterButton: 'S’abonner',
      newsletterSuccess: 'Merci ! Vous êtes inscrit à la lettre Nuvora.',
      ctaBandTitle: 'Prêt à Publier ou Accélérer Votre Trafic Organique ?',
      ctaBandSub: 'Réservez un article invité, une insertion de lien ou un audit SEO avec notre rédaction.',
      ctaBandBtn: 'Démarrer une Demande',
    },
    desks: [
      { title: 'Outils IA', desc: 'Tests pratiques de copilotes et d’agents.', category: 'AI Tools' },
      { title: 'SEO & Croissance', desc: 'Audits techniques, schema et visibilité IA.', category: 'SEO & Growth' },
      { title: 'SaaS & Logiciels', desc: 'Stacks de productivité et comparatifs.', category: 'SaaS & Software' },
      { title: 'Automatisation', desc: 'Workflows fiables reliant APIs et LLMs.', category: 'Automation' },
      { title: 'Actualités Tech', desc: 'Brèves concises sur la recherche et le marché.', category: 'Tech News' },
    ],
    serviceCards: [
      {
        title: 'Articles Invités (Guest Posting)',
        badge: 'Éditorial',
        desc: 'Publiez des tribunes expertes relues par nos éditeurs avec visibilité contextuelle.',
        href: '/services/guest-posts/',
        cta: 'Voir les Règles',
      },
      {
        title: 'Insertions de Liens',
        badge: 'Contextuel',
        desc: 'Intégrez des références pertinentes dans nos guides déjà indexés.',
        href: '/services/link-insertions/',
        cta: 'Voir le Catalogue',
      },
      {
        title: 'Stratégie SEO & Contenu',
        badge: 'Croissance',
        desc: 'Audits techniques, cocons sémantiques et migration de domaine.',
        href: '/services/seo/',
        cta: 'Découvrir les Services',
      },
    ],
    workflowSteps: [
      { step: '01', title: 'Partagez Votre Objectif', desc: 'Envoyez votre URL, sujet ou besoin SEO via notre formulaire ou WhatsApp.' },
      { step: '02', title: 'Revue Éditoriale', desc: 'Validation thématique et technique sous 24 heures ouvrées.' },
      { step: '03', title: 'Rédaction & Intégration', desc: 'Optimisation du balisage schema et du maillage interne.' },
      { step: '04', title: 'En Ligne & Indexé', desc: 'Réception de l’URL publiée et confirmation dans le sitemap.' },
    ],
    post: {
      toc: 'Sur cette page',
      share: 'Partager l’article',
      copyLink: 'Copier le lien',
      copied: 'Copié !',
      related: 'Lectures Associées',
      ctaTitle: 'Vous souhaitez mettre en avant votre marque sur Nuvora ?',
      ctaDesc: 'Nous acceptons les contributions expertes, insertions de liens et partenariats SEO.',
      ctaBtn: 'Voir les Options',
      fallbackNotice: 'Cet article est affiché en anglais en attendant la version localisée.',
      minRead: 'lecture',
    },
    filters: {
      all: 'Tout',
      searchPlaceholder: 'Rechercher articles, guides ou sujets...',
      noResults: 'Aucun article trouvé. Essayez de réinitialiser votre recherche.',
    },
    footer: {
      tagline: 'Publication indépendante sur l’IA, la tech et la croissance SEO.',
      publication: 'Publication',
      partnerships: 'Partenariats',
      legal: 'Confiance & Mentions',
      editorialPolicy: 'Charte Éditoriale',
      privacy: 'Confidentialité',
      terms: 'Conditions d’Utilisation',
      disclaimer: 'Divulgation & Avertissement',
      guestPosts: 'Articles Invités',
      linkInsertions: 'Insertions de Liens',
      seoServices: 'Services SEO',
      rights: 'Tous droits réservés.',
    },
    common: {
      themeToggle: 'Basculer le mode sombre',
      languageLabel: 'Langue',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      whatsappCta: 'Discuter sur WhatsApp',
    },
  },
  pt: {
    nav: {
      home: 'Início',
      news: 'Notícias',
      guides: 'Guias',
      blog: 'Blog',
      services: 'Serviços',
      about: 'Sobre',
      contact: 'Contato',
      publishWithUs: 'Publique Conosco',
    },
    eyebrows: {
      dailyDispatch: 'BOLETIM DIÁRIO',
      featuredGuides: 'GUIAS DEFINITIVOS',
      coverageDesks: 'EDITORIAS',
      dailyBlog: 'BLOG DIÁRIO',
      services: 'PARCERIAS & CRESCIMENTO',
      workflow: 'FLUXO DE TRABALHO',
      officePartnerships: 'ESCRITÓRIO & PARCERIAS',
    },
    hero: {
      headline: 'Inteligência Independente em IA, Software e Crescimento SEO.',
      subheadline:
        'Análises diárias de ferramentas de IA, guias técnicos de SEO e parcerias editoriais de alta autoridade para fundadores e equipes digitais.',
      ctaPrimary: 'Explorar Guias',
      ctaSecondary: 'Fale Conosco',
      leadStoryLabel: 'Matéria Principal',
      readArticle: 'Ler artigo completo',
    },
    sections: {
      latestNewsTitle: 'Últimas Notícias de IA e Busca',
      latestNewsSub: 'Resumos verificados sobre atualizações de busca, preços de modelos e mercado.',
      viewAllNews: 'Todas as Notícias',
      guidesTitle: 'Guias & Playbooks Aprofundados',
      guidesSub: 'Estratégias passo a passo testadas em domínios reais.',
      viewAllGuides: 'Todos os Guias',
      desksTitle: '5 Editorias Principais',
      desksSub: 'Verticais focadas em adoção prática e autoridade orgânica.',
      blogTitle: 'Blog Diário e Análises',
      blogSub: 'Comparativos práticos, stacks SaaS e fluxos de automação.',
      viewAllBlog: 'Arquivo Completo',
      servicesTitle: 'Seja Parceiro da Nuvora',
      servicesSub: 'Guest posts editoriais, inserções contextuais de links e auditorias técnicas de SEO.',
      workflowTitle: 'Como Funcionam as Parcerias',
      workflowSub: 'Processo claro em 4 etapas com revisão editorial rigorosa e entrega ágil.',
      newsletterTitle: 'Receba o Boletim Semanal da Nuvora',
      newsletterSub: 'Um e-mail direto com as melhores ferramentas de IA, mudanças no Google e táticas de crescimento.',
      newsletterPlaceholder: 'voce@empresa.com',
      newsletterButton: 'Inscrever-se',
      newsletterSuccess: 'Obrigado! Você está inscrito no boletim Nuvora.',
      ctaBandTitle: 'Pronto para Publicar ou Escalar seu Tráfego Orgânico?',
      ctaBandSub: 'Reserve um guest post, inserção de link ou auditoria SEO com nossa equipe editorial.',
      ctaBandBtn: 'Iniciar Contato',
    },
    desks: [
      { title: 'Ferramentas de IA', desc: 'Testes reais de copilotos e agentes.', category: 'AI Tools' },
      { title: 'SEO & Crescimento', desc: 'Auditorias técnicas, schema e busca por IA.', category: 'SEO & Growth' },
      { title: 'SaaS & Software', desc: 'Stacks de produtividade e comparativos.', category: 'SaaS & Software' },
      { title: 'Automação', desc: 'Fluxos integrando APIs e modelos LLM.', category: 'Automation' },
      { title: 'Notícias Tech', desc: 'Resumos objetivos sobre busca e mercado.', category: 'Tech News' },
    ],
    serviceCards: [
      {
        title: 'Guest Posting (Escreva para Nós)',
        badge: 'Editorial',
        desc: 'Publique artigos de autoridade revisados por editores com visibilidade contextual.',
        href: '/services/guest-posts/',
        cta: 'Ver Diretrizes',
      },
      {
        title: 'Inserções de Links (Niche Edits)',
        badge: 'Contextual',
        desc: 'Insira referências relevantes em guias já indexados e artigos de recursos.',
        href: '/services/link-insertions/',
        cta: 'Ver Catálogo',
      },
      {
        title: 'Estratégia SEO & Conteúdo',
        badge: 'Crescimento',
        desc: 'Auditorias técnicas, clusters de tópicos e migração de domínio.',
        href: '/services/seo/',
        cta: 'Explorar Serviços',
      },
    ],
    workflowSteps: [
      { step: '01', title: 'Compartilhe seu Objetivo', desc: 'Envie sua URL, tema ou escopo SEO pelo formulário ou WhatsApp.' },
      { step: '02', title: 'Revisão Editorial', desc: 'Validamos relevância temática e requisitos técnicos em até 24 horas.' },
      { step: '03', title: 'Produção & Publicação', desc: 'Otimizamos formatação, schema markup e links internos.' },
      { step: '04', title: 'No Ar & Indexado', desc: 'Receba sua URL ao vivo e confirmação no sitemap.' },
    ],
    post: {
      toc: 'Nesta página',
      share: 'Compartilhar artigo',
      copyLink: 'Copiar link',
      copied: 'Copiado!',
      related: 'Leituras Relacionadas',
      ctaTitle: 'Quer destacar sua marca ou guia na Nuvora?',
      ctaDesc: 'Aceitamos guest posts de qualidade, inserções de links e parcerias de crescimento SEO.',
      ctaBtn: 'Ver Opções',
      fallbackNotice: 'Este artigo está sendo exibido em inglês enquanto preparamos a edição localizada.',
      minRead: 'leitura',
    },
    filters: {
      all: 'Tudo',
      searchPlaceholder: 'Buscar artigos, guias ou tópicos...',
      noResults: 'Nenhum artigo encontrado. Tente limpar a busca ou mudar a categoria.',
    },
    footer: {
      tagline: 'Publicação independente sobre IA, tecnologia e crescimento SEO.',
      publication: 'Publicação',
      partnerships: 'Parcerias',
      legal: 'Confiança & Legal',
      editorialPolicy: 'Política Editorial',
      privacy: 'Privacidade',
      terms: 'Termos de Uso',
      disclaimer: 'Divulgação & Aviso',
      guestPosts: 'Guest Posting',
      linkInsertions: 'Inserções de Links',
      seoServices: 'Serviços SEO',
      rights: 'Todos os direitos reservados.',
    },
    common: {
      themeToggle: 'Alternar modo escuro',
      languageLabel: 'Idioma',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
      whatsappCta: 'Conversar no WhatsApp',
    },
  },
};
