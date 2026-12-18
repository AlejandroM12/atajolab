import type { Locale, Localized } from "../i18n/config";

/**
 * Content of the studio layer: the six service areas, the unified portfolio and the studio profile.
 * Rule: only what is real. No invented clients, testimonials, metrics or awards.
 */

export type AreaId = "web" | "software" | "ia" | "diseno" | "video" | "productos" | "auditoria";

/** How a piece of work is classified. Never presented as a client project unless it is one. */
export type WorkType = "own-product" | "own-demo" | "personal";

export interface AreaSource {
  id: AreaId;
  slug: Localized<string>;
  title: Localized<string>;
  /** One short, punchy line. */
  tagline: Localized<string>;
  /** Two sentences at most. */
  lead: Localized<string>;
  /** What we do inside this area. Short noun phrases. */
  items: Localized<string[]>;
  /** What it is for, in the client's words. */
  outcomes: Localized<string[]>;
  /** Works that back this area. */
  proof: string[];
  /** Honest note shown when the area has fewer public examples. */
  note?: Localized<string>;
  /** Pre-filled brief for the contact form. */
  brief: Localized<string>;
  seoTitle: Localized<string>;
  seoDescription: Localized<string>;
}

export const areaSources: AreaSource[] = [
  {
    id: "web",
    slug: { es: "diseno-web", en: "web-design" },
    title: { es: "Diseño y desarrollo web", en: "Web design & development" },
    tagline: { es: "Webs que se ven bien y trabajan para vos.", en: "Websites that look great and work for you." },
    lead: {
      es: "Sitios institucionales, landings, tiendas y catálogos, diseñados y programados de punta a punta. Rápidos, accesibles y listos para aparecer en Google.",
      en: "Company sites, landing pages, stores and catalogs, designed and built end to end. Fast, accessible and ready to be found on Google.",
    },
    items: {
      es: ["Sitios institucionales", "Landing pages", "Tiendas online y e-commerce", "Catálogos digitales", "Portfolios", "Rediseños", "Webs interactivas y micrositios", "Mantenimiento y optimización"],
      en: ["Company websites", "Landing pages", "Online stores and e-commerce", "Digital catalogs", "Portfolios", "Redesigns", "Interactive sites and microsites", "Maintenance and optimization"],
    },
    outcomes: {
      es: ["Que te encuentren y te entiendan en segundos", "Que consultar o comprar sea fácil desde el celular", "Que puedas actualizarla sin depender de nadie"],
      en: ["People find you and understand you in seconds", "Asking or buying is easy from a phone", "You can update it without depending on anyone"],
    },
    proof: ["shop", "atajolab-qr", "agendia"],
    brief: {
      es: "Quiero consultar por un sitio web. Mi negocio es: … Lo que necesito que logre es: …",
      en: "I'd like to ask about a website. My business is: … What it needs to achieve: …",
    },
    seoTitle: { es: "Diseño y desarrollo web a medida", en: "Custom web design and development" },
    seoDescription: {
      es: "Sitios web, landings, tiendas online y catálogos digitales diseñados y programados a medida. Rápidos, accesibles y optimizados para buscadores.",
      en: "Custom websites, landing pages, online stores and digital catalogs. Fast, accessible and search-friendly.",
    },
  },
  {
    id: "software",
    slug: { es: "software-y-apps", en: "software-and-apps" },
    title: { es: "Software y aplicaciones", en: "Software & applications" },
    tagline: { es: "Sistemas hechos a la medida de tu forma de trabajar.", en: "Systems built around the way you work." },
    lead: {
      es: "Aplicaciones web, sistemas de gestión, paneles y plataformas SaaS. Reemplazamos planillas y procesos manuales por herramientas claras que tu equipo realmente usa.",
      en: "Web applications, management systems, dashboards and SaaS platforms. We replace spreadsheets and manual steps with clear tools your team actually uses.",
    },
    items: {
      es: ["Software a medida", "Aplicaciones web", "Plataformas SaaS", "Sistemas de gestión y CRM", "Dashboards", "APIs e integraciones", "Digitalización de procesos", "Modernización de sistemas"],
      en: ["Custom software", "Web applications", "SaaS platforms", "Management systems and CRM", "Dashboards", "APIs and integrations", "Process digitization", "Legacy modernization"],
    },
    outcomes: {
      es: ["Todo tu trabajo en un solo lugar", "Menos errores de carga y menos tareas manuales", "Un sistema que crece con tu negocio"],
      en: ["All your work in one place", "Fewer data-entry mistakes and manual tasks", "A system that grows with your business"],
    },
    proof: ["agendia", "adhera", "presupuestos", "signaldesk"],
    note: {
      es: "Aplicaciones móviles: las evaluamos caso por caso. Todavía no hay una publicada para mostrar.",
      en: "Mobile apps: evaluated case by case. There is no published one to show yet.",
    },
    brief: {
      es: "Necesito un sistema o aplicación. Hoy lo resuelvo así: … Lo que querría mejorar: …",
      en: "I need a system or app. Today I handle it like this: … What I'd like to improve: …",
    },
    seoTitle: { es: "Software a medida y aplicaciones web", en: "Custom software and web applications" },
    seoDescription: {
      es: "Software a medida, aplicaciones web, sistemas de gestión, dashboards e integraciones. Digitalizamos procesos y modernizamos sistemas existentes.",
      en: "Custom software, web apps, management systems, dashboards and integrations. We digitize processes and modernize existing systems.",
    },
  },
  {
    id: "ia",
    slug: { es: "ia-y-automatizacion", en: "ai-and-automation" },
    title: { es: "IA y automatización", en: "AI & automation" },
    tagline: { es: "Que las tareas repetitivas se hagan solas.", en: "Let repetitive tasks run themselves." },
    lead: {
      es: "Asistentes, automatizaciones e integraciones con inteligencia artificial para atender, ordenar y procesar información sin trabajo manual.",
      en: "Assistants, automations and AI integrations to answer, organize and process information without manual work.",
    },
    items: {
      es: ["Asistentes y chatbots", "Agentes de IA", "Automatización de tareas", "Integraciones con servicios externos", "Automatización comercial", "Procesamiento de documentos", "Soluciones con IA a medida"],
      en: ["Assistants and chatbots", "AI agents", "Task automation", "Integrations with external services", "Sales automation", "Document processing", "Custom AI solutions"],
    },
    outcomes: {
      es: ["Respuestas e informes sin escribirlos a mano", "Datos que viajan solos entre tus herramientas", "IA aplicada donde ahorra tiempo, no como adorno"],
      en: ["Answers and reports without typing them by hand", "Data that moves between your tools on its own", "AI where it saves time, not as decoration"],
    },
    proof: ["adhera", "signaldesk"],
    note: {
      es: "Estos ejemplos son demos. Cada caso para clientes se evalúa según su necesidad.",
      en: "These examples are demos. Each client case is scoped to its own need.",
    },
    brief: {
      es: "Quiero automatizar o sumar IA a una tarea. Lo que hoy se hace a mano es: …",
      en: "I'd like to automate or add AI to a task. What's done by hand today: …",
    },
    seoTitle: { es: "Inteligencia artificial y automatización para negocios", en: "AI and automation for businesses" },
    seoDescription: {
      es: "Asistentes, chatbots, automatizaciones y procesamiento de documentos con IA, integrados a las herramientas que ya usás.",
      en: "Assistants, chatbots, automations and AI document processing, integrated with the tools you already use.",
    },
  },
  {
    id: "diseno",
    slug: { es: "diseno-y-creatividad", en: "design-and-creative" },
    title: { es: "Diseño y creatividad digital", en: "Design & digital creative" },
    tagline: { es: "Interfaces y piezas con criterio visual propio.", en: "Interfaces and pieces with a point of view." },
    lead: {
      es: "Diseño de interfaces y productos digitales, y las piezas que los acompañan: gráficas, presentaciones y contenido para redes.",
      en: "Interface and digital product design, plus the pieces around them: graphics, presentations and social content.",
    },
    items: {
      es: ["Diseño de interfaces (UX/UI)", "Diseño de productos digitales", "Piezas gráficas digitales", "Material promocional", "Presentaciones", "Diseño para redes sociales"],
      en: ["Interface design (UX/UI)", "Digital product design", "Digital graphic pieces", "Promotional material", "Presentations", "Social media design"],
    },
    outcomes: {
      es: ["Una imagen coherente en web, redes y material", "Pantallas claras que se entienden sin manual", "Piezas listas para publicar"],
      en: ["One consistent look across web, social and print-ready material", "Clear screens that need no manual", "Pieces ready to publish"],
    },
    proof: ["atajolab-qr", "presupuestos"],
    brief: {
      es: "Busco diseño para: … (interfaz / piezas / redes / presentación). Referencias: …",
      en: "I'm looking for design for: … (interface / pieces / social / presentation). References: …",
    },
    seoTitle: { es: "Diseño UX/UI y creatividad digital", en: "UX/UI design and digital creative" },
    seoDescription: {
      es: "Diseño de interfaces, productos digitales, piezas gráficas, presentaciones y contenido para redes sociales.",
      en: "Interface design, digital products, graphic pieces, presentations and social media content.",
    },
  },
  {
    id: "video",
    slug: { es: "edicion-audiovisual", en: "video-editing" },
    title: { es: "Edición audiovisual", en: "Video & motion" },
    tagline: { es: "Video corto que se mira hasta el final.", en: "Short video people watch to the end." },
    lead: {
      es: "Reels, clips y videos de producto con subtítulos dinámicos y motion graphics. Combinamos edición a mano con herramientas propias para producir en volumen.",
      en: "Reels, clips and product videos with dynamic captions and motion graphics. We combine hand editing with our own tooling to produce at volume.",
    },
    items: {
      es: ["Reels, TikTok y YouTube Shorts", "Clips de streaming y podcasts", "Subtítulos dinámicos", "Videos publicitarios", "Demostraciones de producto", "Motion graphics"],
      en: ["Reels, TikTok and YouTube Shorts", "Streaming and podcast clips", "Dynamic captions", "Ad videos", "Product demos", "Motion graphics"],
    },
    outcomes: {
      es: ["Contenido constante sin saturar a tu equipo", "Videos de producto que explican en 30 segundos", "Formato listo para cada red"],
      en: ["Steady content without overloading your team", "Product videos that explain in 30 seconds", "The right format for each platform"],
    },
    proof: [],
    note: {
      es: "Estamos armando el portfolio audiovisual. Pedí ejemplos y te los enviamos.",
      en: "We are building the video portfolio. Ask and we will send examples.",
    },
    brief: {
      es: "Necesito edición de video. Formato (reels / clips / publicidad): … Material que tengo: …",
      en: "I need video editing. Format (reels / clips / ads): … Material I have: …",
    },
    seoTitle: { es: "Edición de video, reels y motion graphics", en: "Video editing, reels and motion graphics" },
    seoDescription: {
      es: "Edición de reels, TikTok, Shorts, clips de streaming y podcasts, videos publicitarios y demostraciones de producto con motion graphics.",
      en: "Editing for reels, TikTok, Shorts, streaming and podcast clips, ad videos and product demos with motion graphics.",
    },
  },
  {
    id: "productos",
    slug: { es: "productos-digitales", en: "digital-products" },
    title: { es: "Productos digitales", en: "Digital products" },
    tagline: { es: "De una idea a algo que se usa y se vende.", en: "From an idea to something people use and buy." },
    lead: {
      es: "Diseñamos y desarrollamos productos digitales: herramientas interactivas, microaplicaciones, plantillas y recursos descargables, listos para lanzar y comercializar.",
      en: "We design and build digital products: interactive tools, micro-apps, templates and downloadable resources, ready to launch and sell.",
    },
    items: {
      es: ["Desarrollo de productos digitales", "Microaplicaciones", "Herramientas interactivas", "Plantillas y recursos descargables", "Productos bajo suscripción", "Plataformas de comercialización"],
      en: ["Digital product development", "Micro-apps", "Interactive tools", "Templates and downloadable resources", "Subscription products", "Sales platforms"],
    },
    outcomes: {
      es: ["Una idea validada con algo real en las manos", "Un producto que puede cobrarse y crecer", "Menos tiempo entre el boceto y el lanzamiento"],
      en: ["An idea validated with something real in hand", "A product that can charge and grow", "Less time between sketch and launch"],
    },
    proof: ["agendia", "presupuestos", "costos", "atajolab-qr"],
    note: {
      es: "Los productos que ves en AtajoLab son propios. También podemos construir el tuyo.",
      en: "The products you see on AtajoLab are our own. We can build yours too.",
    },
    brief: {
      es: "Tengo una idea de producto digital: … Quiero que sirva para: …",
      en: "I have a digital product idea: … I want it to be used for: …",
    },
    seoTitle: { es: "Desarrollo de productos digitales", en: "Digital product development" },
    seoDescription: {
      es: "Desarrollo de productos digitales: microaplicaciones, herramientas interactivas, plantillas y plataformas de comercialización.",
      en: "Digital product development: micro-apps, interactive tools, templates and sales platforms.",
    },
  },
  {
    id: "auditoria",
    slug: { es: "auditoria-y-optimizacion", en: "audit-and-optimization" },
    title: { es: "Auditoría y optimización", en: "Audit & optimization" },
    tagline: { es: "Encontramos qué frena a tu sitio y lo arreglamos.", en: "We find what slows your site down and fix it." },
    lead: {
      es: "Revisamos velocidad, SEO, accesibilidad y experiencia de uso con evidencia medible, y te entregamos un plan priorizado.",
      en: "We review speed, SEO, accessibility and user experience with measurable evidence, and hand you a prioritized plan.",
    },
    items: {
      es: ["SEO técnico", "Rendimiento web", "Accesibilidad", "Auditoría de experiencia de usuario", "Análisis de sitios y tiendas", "Optimización de conversiones", "Consultoría tecnológica"],
      en: ["Technical SEO", "Web performance", "Accessibility", "UX audits", "Site and store analysis", "Conversion optimization", "Technology consulting"],
    },
    outcomes: {
      es: ["Saber exactamente qué mejorar primero", "Un sitio más rápido y más fácil de encontrar", "Decisiones basadas en datos, no en intuición"],
      en: ["Know exactly what to improve first", "A faster site that is easier to find", "Decisions based on data, not hunches"],
    },
    proof: ["web-auditor"],
    note: {
      es: "Usamos una herramienta propia de auditoría. Es de uso interno: no está a la venta.",
      en: "We use our own audit tooling. It is for internal use and not for sale.",
    },
    brief: {
      es: "Quiero una auditoría de este sitio: … Lo que me preocupa: …",
      en: "I'd like an audit of this site: … What worries me: …",
    },
    seoTitle: { es: "Auditoría web: SEO, rendimiento y accesibilidad", en: "Web audit: SEO, performance and accessibility" },
    seoDescription: {
      es: "Auditorías de SEO, rendimiento, accesibilidad y experiencia de usuario con plan de mejoras priorizado.",
      en: "SEO, performance, accessibility and UX audits with a prioritized improvement plan.",
    },
  },
];

export interface Area {
  id: AreaId;
  number: string;
  slug: string;
  title: string;
  tagline: string;
  lead: string;
  items: string[];
  outcomes: string[];
  proof: string[];
  note?: string;
  brief: string;
  seoTitle: string;
  seoDescription: string;
}

export function getAreas(locale: Locale): Area[] {
  return areaSources.map((a, i) => ({
    id: a.id,
    number: String(i + 1).padStart(2, "0"),
    slug: a.slug[locale],
    title: a.title[locale],
    tagline: a.tagline[locale],
    lead: a.lead[locale],
    items: a.items[locale],
    outcomes: a.outcomes[locale],
    proof: a.proof,
    note: a.note?.[locale],
    brief: a.brief[locale],
    seoTitle: a.seoTitle[locale],
    seoDescription: a.seoDescription[locale],
  }));
}

export function areaPaths(id: AreaId): Localized<string> {
  const a = areaSources.find((x) => x.id === id);
  if (!a) throw new Error(`Unknown area: ${id}`);
  return { es: `/es/soluciones/${a.slug.es}/`, en: `/en/solutions/${a.slug.en}/` };
}

/* ---------- Portfolio ---------- */

export interface WorkImage {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
}

export interface WorkSource {
  id: string;
  name: string;
  type: WorkType;
  areas: AreaId[];
  /** Short, one line. */
  tagline: Localized<string>;
  cover: WorkImage;
  /** Internal page: a project case study or a product page. */
  page: { kind: "project" | "microapp"; id: string } | null;
  /** External live site or demo. */
  external?: string;
  /** Used for tile sizing on the grid. */
  tone: "dark" | "paper";
}

export const workSources: WorkSource[] = [
  {
    id: "agendia",
    name: "Agendia",
    type: "own-product",
    areas: ["software", "web"],
    tagline: { es: "Turnos online y recordatorios automáticos.", en: "Online booking and automatic reminders." },
    cover: {
      src: "/images/microapps/agendia/agenda-equipo.webp",
      width: 1600,
      height: 1100,
      alt: {
        es: "Agenda de Agendia con los turnos de tres profesionales de una barbería de ejemplo, en una sola vista. Datos ficticios.",
        en: "Agendia schedule showing the appointments of three professionals at a sample barbershop in a single view. Fictional data.",
      },
    },
    page: { kind: "microapp", id: "agendia" },
    external: "https://agendia.atajolab.com.ar",
    tone: "dark",
  },
  {
    id: "adhera",
    name: "Adhera",
    type: "own-demo",
    areas: ["software"],
    tagline: { es: "Preentrevistas conversacionales y panel de asesores.", en: "Conversational pre-interviews and an advisor dashboard." },
    cover: {
      src: "/images/projects/adhera/panel.webp",
      width: 1600,
      height: 1000,
      alt: { es: "Panel de asesores de Adhera con datos ficticios.", en: "Adhera advisor dashboard with fictional data." },
    },
    page: { kind: "project", id: "adhera" },
    tone: "paper",
  },
  {
    id: "atajolab-qr",
    name: "AtajoLab QR",
    type: "own-product",
    areas: ["diseno", "web"],
    tagline: { es: "Diseñá códigos QR con estilo propio.", en: "Design QR codes with a style of their own." },
    cover: {
      src: "/images/microapps/atajolab-qr/editor-avanzado.webp",
      width: 1400,
      height: 875,
      alt: { es: "Editor de AtajoLab QR con opciones de estilo.", en: "AtajoLab QR editor with style options." },
    },
    page: { kind: "microapp", id: "atajolab-qr" },
    external: "https://qr.atajolab.com.ar",
    tone: "paper",
  },
  {
    id: "presupuestos",
    name: "AtajoLab Presupuestos",
    type: "own-product",
    areas: ["software"],
    tagline: { es: "Presupuestos profesionales en PDF, en minutos.", en: "Professional PDF quotes in minutes." },
    cover: {
      src: "/images/microapps/atajolab-presupuestos/editor.webp",
      width: 1600,
      height: 944,
      alt: { es: "Editor de AtajoLab Presupuestos.", en: "AtajoLab Presupuestos editor." },
    },
    page: { kind: "microapp", id: "atajolab-presupuestos" },
    external: "https://presupuestos.atajolab.com.ar",
    tone: "dark",
  },
  {
    id: "costos",
    name: "AtajoLab Costos",
    type: "own-product",
    areas: ["software"],
    tagline: { es: "Cuánto cobrar y cuánto ganás, sin planillas.", en: "What to charge and what you earn, no spreadsheets." },
    cover: {
      src: "/images/microapps/calculadora-costos-precios/resultado.webp",
      width: 1440,
      height: 900,
      alt: { es: "Resultado de la calculadora de costos y precios.", en: "Cost and pricing calculator result." },
    },
    page: { kind: "microapp", id: "calculadora-costos-precios" },
    external: "https://costos.atajolab.com.ar",
    tone: "paper",
  },
  {
    id: "shop",
    name: "AtajoLab Shop",
    type: "own-product",
    areas: ["web"],
    tagline: { es: "Tienda de productos QR y NFC personalizados.", en: "Store for custom QR and NFC products." },
    cover: {
      src: "/images/shop/productos-qr-nfc.webp",
      width: 1600,
      height: 1000,
      alt: { es: "Productos físicos con QR y NFC de AtajoLab Shop.", en: "Physical QR and NFC products from AtajoLab Shop." },
    },
    page: null,
    external: "https://tienda.atajolab.com.ar/",
    tone: "dark",
  },
  {
    id: "signaldesk",
    name: "SignalDesk",
    type: "personal",
    areas: ["software", "ia"],
    tagline: { es: "Consola de incidentes con hipótesis de diagnóstico.", en: "Incident console with diagnostic hypotheses." },
    cover: {
      src: "/images/projects/signaldesk/dashboard.webp",
      width: 1024,
      height: 490,
      alt: { es: "Panel de incidentes de SignalDesk con filtros y totales por estado.", en: "SignalDesk incident dashboard with filters and totals by status." },
    },
    page: { kind: "project", id: "signaldesk" },
    external: "https://signaldesk-pearl.vercel.app",
    tone: "dark",
  },
];

export type Work = Omit<WorkSource, "tagline" | "cover"> & { tagline: string; cover: Omit<WorkImage, "alt"> & { alt: string } };

export function getWorks(locale: Locale): Work[] {
  return workSources.map((w) => ({
    ...w,
    tagline: w.tagline[locale],
    cover: { ...w.cover, alt: w.cover.alt[locale] },
  }));
}


/* ---------- Studio profile ---------- */

export const profile = {
  name: "Alejandro Morel",
  linkedin: "https://www.linkedin.com/in/morelalejandro/",
  github: "https://github.com/AlejandroM12",
  role: { es: "Ingeniería de software full stack", en: "Full stack software engineering" } as Localized<string>,
} as const;
