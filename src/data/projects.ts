import type { Locale } from "../i18n/config";
import type { Project, ProjectSource } from "../types/project";
import { resolveImage } from "./microapps";

/** Case studies. Only real projects, described with verified facts. */
export const projectSources: ProjectSource[] = [
  {
    id: "adhera",
    slug: { es: "adhera", en: "adhera" },
    name: "Adhera",
    kind: "CUSTOM_DEVELOPMENT",
    summary: {
      es: "Plataforma a medida de preentrevistas conversacionales, con cuestionarios configurables y un panel de gestión para asesores.",
      en: "A custom platform for conversational pre-interviews, with configurable questionnaires and a management dashboard for advisors.",
    },
    description: {
      es: "Adhera es un proyecto de AtajoLab que muestra cómo desarrollamos plataformas digitales a medida: un sistema conversacional que guía al interesado en una preentrevista y un panel de gestión para que el equipo organice solicitudes, seguimiento y entrevistas.",
      en: "Adhera is an AtajoLab project that shows how we build custom digital platforms: a conversational system that guides each prospect through a pre-interview, and a management dashboard where the team organizes applications, follow-up and interviews.",
    },
    sections: {
      es: [
        {
          title: "El punto de partida",
          paragraphs: [
            "En un proceso de afiliación, la primera conversación con cada interesado suele repetirse: las mismas preguntas, respuestas repartidas en distintos mensajes y datos que después hay que ordenar a mano antes de la entrevista.",
          ],
        },
        {
          title: "La propuesta",
          paragraphs: [
            "El interesado responde una preentrevista paso a paso, en formato de conversación. Las preguntas cambian según sus respuestas, y lo que responde queda guardado: si recarga la página, retoma donde estaba.",
            "Del otro lado, los asesores reciben cada solicitud ordenada en un panel. Desde ahí asignan responsables, dejan notas, marcan aclaraciones pendientes, agendan entrevistas y descargan la ficha en PDF.",
            "Los cuestionarios se editan desde el panel y se publican por versiones: las conversaciones nuevas usan la versión publicada y las anteriores conservan la suya.",
          ],
        },
      ],
      en: [
        {
          title: "The starting point",
          paragraphs: [
            "In a membership enrollment process, the first conversation with each prospect tends to repeat itself: the same questions, answers scattered across several messages, and details that have to be organized by hand before the interview.",
          ],
        },
        {
          title: "The approach",
          paragraphs: [
            "Prospects complete a step-by-step pre-interview in a conversational format. Questions adapt to their answers, and progress is saved: if they reload the page, they pick up where they left off.",
            "On the other side, advisors get every application organized in a dashboard. From there they assign owners, add notes, flag pending clarifications, schedule interviews and download each record as a PDF.",
            "Questionnaires are edited from the dashboard and published as versions: new conversations use the published version, while earlier ones keep theirs.",
          ],
        },
      ],
    },
    features: {
      es: [
        "Cuestionarios conversacionales.",
        "Preguntas condicionales según las respuestas.",
        "Gestión de interesados con asignación de asesores.",
        "Seguimiento con notas, aclaraciones e historial.",
        "Agenda de entrevistas.",
        "Exportación de la ficha a PDF.",
        "Cuestionarios editables y versionados.",
      ],
      en: [
        "Conversational questionnaires.",
        "Conditional questions based on answers.",
        "Prospect management with advisor assignment.",
        "Follow-up with notes, clarifications and history.",
        "Interview scheduling.",
        "PDF export of each record.",
        "Editable, versioned questionnaires.",
      ],
    },
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma"],
    images: [
      {
        src: "/images/projects/adhera/panel.webp",
        width: 1600,
        height: 1000,
        alt: {
          es: "Panel de asesores de Adhera con indicadores de la semana, solicitudes para revisar, próximas entrevistas, embudo comercial y actividad reciente. Datos ficticios.",
          en: "Adhera advisor dashboard with weekly indicators, applications to review, upcoming interviews, sales funnel and recent activity. Fictional data.",
        },
        caption: { es: "Resumen del panel de asesores.", en: "Advisor dashboard overview." },
      },
      {
        src: "/images/projects/adhera/ficha.webp",
        width: 1600,
        height: 681,
        alt: {
          es: "Ficha de una solicitud en Adhera con estado, tipo de plan, localidad, puntos para revisar en la entrevista y gestión del asesor responsable. Datos ficticios.",
          en: "Application record in Adhera with status, plan type, location, points to review in the interview and advisor assignment. Fictional data.",
        },
        caption: { es: "Ficha de una solicitud.", en: "Application record." },
      },
      {
        src: "/images/projects/adhera/observaciones.webp",
        width: 1290,
        height: 768,
        alt: {
          es: "Respuestas de una preentrevista en Adhera con observaciones y aclaraciones pendientes agregadas por el asesor. Datos ficticios.",
          en: "Pre-interview answers in Adhera with notes and pending clarifications added by the advisor. Fictional data.",
        },
        caption: { es: "Observaciones y aclaraciones del asesor.", en: "Advisor notes and clarifications." },
      },
    ],
    links: [],
    disclaimers: {
      es: [
        "El video muestra el funcionamiento real de la plataforma. En la demostración la conversación se simula en el navegador y no envía mensajes de WhatsApp.",
        "Todos los nombres y datos que aparecen en el video y en estas capturas son ficticios.",
        "Adhera es un proyecto de portfolio de AtajoLab. No es una implementación para un cliente ni un producto a la venta.",
      ],
      en: [
        "The video shows the platform actually running. In the demonstration the conversation is simulated in the browser and no WhatsApp messages are sent.",
        "All names and data shown in the video and in these screenshots are fictional.",
        "Adhera is an AtajoLab portfolio project. It is not an implementation for a client or a product for sale.",
      ],
    },
    featured: true,
    seoDescription: {
      es: "Adhera: plataforma a medida de preentrevistas conversacionales con panel de gestión para asesores. Incluye una demostración en video.",
      en: "Adhera: a custom platform for conversational pre-interviews with a management dashboard for advisors. Includes a video demonstration.",
    },
    video: {
      src: { es: "/videos/adhera/adhera-demo-es.mp4", en: "/videos/adhera/adhera-demo-en.mp4" },
      poster: "/images/projects/adhera/video-poster.webp",
      width: 1280,
      height: 784,
      duration: 55,
      title: { es: "Demostración de Adhera", en: "Adhera demonstration" },
      description: {
        es: "Recorrido de 55 segundos por Adhera en funcionamiento: la preentrevista conversacional, el panel de asesores, las solicitudes, el seguimiento y las entrevistas. Grabado del software real, con datos ficticios.",
        en: "A 55-second walkthrough of Adhera running: the conversational pre-interview, the advisor dashboard, applications, follow-up and interviews. Recorded from the real software, with fictional data.",
      },
      steps: {
        es: [
          "El interesado conversa con el asistente, como en WhatsApp.",
          "Cada respuesta se valida y la preentrevista se puede retomar.",
          "Las preguntas se adaptan a lo que responde.",
          "El equipo de asesores ingresa a su panel.",
          "El resumen comercial muestra solicitudes nuevas, pendientes y entrevistas.",
          "Cada solicitud llega ordenada, lista para revisar y asignar.",
          "La ficha reúne el perfil, las respuestas y el historial.",
          "Se gestiona el estado, el asesor responsable, las notas y las entrevistas.",
          "La agenda reúne las próximas entrevistas del equipo.",
          "Los cuestionarios se editan y se publican por versiones.",
        ],
        en: [
          "The prospect chats with the assistant, just like on WhatsApp.",
          "Every answer is validated and the pre-interview can be resumed.",
          "Questions adapt to the answers.",
          "The advisor team signs in to their dashboard.",
          "The business overview shows new requests, pending reviews and interviews.",
          "Every request arrives organized, ready to review and assign.",
          "The record gathers the profile, the answers and the history.",
          "Status, assigned advisor, notes and interviews are managed from it.",
          "The calendar gathers the team’s upcoming interviews.",
          "Questionnaires are edited and published as versions.",
        ],
      },
      posterAlt: {
        es: "Panel de asesores de Adhera, con solicitudes nuevas, pendientes de revisión y próximas entrevistas. Datos ficticios.",
        en: "Adhera advisor dashboard with new requests, applications to review and upcoming interviews. Fictional data.",
      },
    },
  },
  {
    id: "atajolab-qr",
    slug: { es: "atajolab-qr", en: "atajolab-qr" },
    name: "AtajoLab QR",
    kind: "OWN_PRODUCT",
    summary: {
      es: "Generador web de códigos QR con diseño listo para imprimir o publicar.",
      en: "Web generator of QR codes with a design ready to print or post.",
    },
    description: {
      es: "AtajoLab QR es la primera herramienta de AtajoLab: sirve para armar códigos QR con diseño que llevan a un enlace, las redes, WhatsApp, el menú, el Wi-Fi o las reseñas y la ubicación de un negocio en Google.",
      en: "AtajoLab QR is AtajoLab's first tool: a web tool for building designed QR codes that lead to a link, social media, WhatsApp, a menu, Wi-Fi or a business's Google reviews and location.",
    },
    sections: {
      es: [
        {
          title: "Qué construimos",
          paragraphs: [
            "Una creación guiada en pasos y un editor avanzado con plantillas, en siete formatos, con edición directa de textos, colores e imágenes.",
            "Los archivos finales (PNG, SVG y PDF) se generan en el servidor. La compra no requiere crear una cuenta, y el acceso a los archivos se puede recuperar con el correo desde otro dispositivo.",
          ],
        },
      ],
      en: [
        {
          title: "What we built",
          paragraphs: [
            "A guided creation in steps and an advanced editor with templates, in seven formats, with direct editing of text, colors and images.",
            "Final files (PNG, SVG and PDF) are generated on the server. Buying doesn't require an account, and access to the files can be recovered by email from another device.",
          ],
        },
      ],
    },
    features: {
      es: [
        "Validación de enlaces de Google Maps y de reseñas.",
        "Creación guiada y editor visual con plantillas, en siete formatos.",
        "Generación de PNG, SVG y PDF en el servidor.",
        "Integración con Mercado Pago Checkout Pro.",
        "Recuperación de acceso por correo.",
      ],
      en: [
        "Validation of Google Maps and review links.",
        "Guided creation and a visual editor with templates, in seven formats.",
        "Server-side PNG, SVG and PDF generation.",
        "Mercado Pago Checkout Pro integration.",
        "Access recovery by email.",
      ],
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Mercado Pago"],
    images: [
      {
        src: "/images/microapps/atajolab-qr/editor-avanzado.webp",
        width: 1400,
        height: 875,
        alt: {
          es: "Editor avanzado de AtajoLab QR con plantillas para empezar a diseñar.",
          en: "AtajoLab QR advanced editor with templates to start designing.",
        },
      },
    ],
    links: [],
    microappId: "atajolab-qr",
    disclaimers: { es: [], en: [] },
    featured: false,
    seoDescription: {
      es: "Caso de estudio: AtajoLab QR, generador web de códigos QR con diseño listo para imprimir o publicar.",
      en: "Case study: AtajoLab QR, a web generator of QR codes with a design ready to print or post.",
    },
  },
  {
    id: "signaldesk",
    slug: { es: "signaldesk", en: "signaldesk" },
    name: "SignalDesk",
    kind: "PERSONAL",
    summary: {
      es: "Consola de incidentes que correlaciona eventos de error y genera hipótesis de diagnóstico acotadas a evidencia real.",
      en: "An incident console that correlates error events and generates diagnostic hypotheses bound to real evidence.",
    },
    description: {
      es: "SignalDesk es un MVP full stack que recibe eventos de error sintéticos, los agrupa en incidentes abiertos y ayuda a investigarlos. El análisis asistido solo puede citar eventos que pertenecen al incidente.",
      en: "SignalDesk is a full stack MVP that ingests synthetic error events, groups them into open incidents and helps investigate them. Assisted analysis can only cite events that belong to the incident.",
    },
    sections: {
      es: [
        {
          title: "El punto de partida",
          paragraphs: [
            "El ruido operativo casi nunca llega como un incidente limpio: el mismo timeout se dispara muchas veces, las ediciones compiten entre sí y un asistente que inventa identificadores es peor que ninguno.",
          ],
        },
        {
          title: "La propuesta",
          paragraphs: [
            "Un circuito chico y verificable: ingesta con validación y deduplicación, investigación con bloqueo optimista e historial de actividad, y análisis cuya salida estructurada se valida contra los eventos reales del incidente antes de guardarse.",
            "La demo pública es de lectura: las escrituras y las métricas internas están bloqueadas desde el servidor, y el análisis usa reglas deterministas locales, sin llamar a ningún modelo externo.",
          ],
        },
      ],
      en: [
        {
          title: "The starting point",
          paragraphs: [
            "Operational noise rarely arrives as a clean incident: the same timeout fires many times, edits race each other, and an assistant that invents event IDs is worse than none.",
          ],
        },
        {
          title: "The approach",
          paragraphs: [
            "A small, verifiable loop: ingestion with validation and deduplication, investigation with optimistic locking and an activity history, and analysis whose structured output is validated against the incident's real events before it is stored.",
            "The public demo is read-mostly: writes and internal metrics are blocked server-side, and analysis uses local deterministic rules, with no external model call.",
          ],
        },
      ],
    },
    features: {
      es: [
        "Lista paginada de incidentes con filtros por estado, severidad, servicio y equipo.",
        "Detalle con eventos en orden cronológico e historial de actividad.",
        "Ingesta con validación, correlación por ventana de tiempo y rechazo de duplicados.",
        "Análisis asistido con evidencia limitada a los eventos del incidente.",
        "Endpoints de salud y métricas de proceso.",
      ],
      en: [
        "Paginated incident list with status, severity, service and team filters.",
        "Detail view with chronological events and activity history.",
        "Ingestion with validation, time-window correlation and duplicate rejection.",
        "Assisted analysis with evidence limited to the incident's events.",
        "Health endpoints and process metrics.",
      ],
    },
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma"],
    images: [
      {
        src: "/images/projects/signaldesk/dashboard.webp",
        width: 1024,
        height: 490,
        alt: {
          es: "Panel de incidentes de SignalDesk con incidentes abiertos, totales por estado y filtros.",
          en: "SignalDesk incident dashboard with open incidents, totals by status and filters.",
        },
        caption: { es: "Panel de incidentes.", en: "Incident dashboard." },
      },
    ],
    links: [
      {
        label: { es: "Ver la demo", en: "View the demo" },
        href: "https://signaldesk-pearl.vercel.app",
        note: {
          es: "La API corre en un plan gratuito que se suspende sin visitas: la primera carga puede tardar.",
          en: "The API runs on a free tier that sleeps when idle: the first load can be slow.",
        },
      },
    ],
    disclaimers: {
      es: ["Todos los eventos de la demo son sintéticos.", "SignalDesk es una demostración de portfolio. No es una implementación para un cliente ni un producto a la venta."],
      en: ["All events in the demo are synthetic.", "SignalDesk is a portfolio demonstration. It is not a client implementation or a product for sale."],
    },
    featured: false,
    seoDescription: {
      es: "SignalDesk, una consola de incidentes con análisis asistido verificable. Demo pública.",
      en: "SignalDesk, an incident console with verifiable assisted analysis. Public demo.",
    },
  },
];

export function resolveProject(source: ProjectSource, locale: Locale): Project {
  return {
    ...source,
    slug: source.slug[locale],
    summary: source.summary[locale],
    description: source.description[locale],
    sections: source.sections[locale],
    features: source.features[locale],
    images: source.images.map((image) => resolveImage(image, locale)),
    links: source.links.map((link) => ({ label: link.label[locale], href: link.href, note: link.note?.[locale] })),
    disclaimers: source.disclaimers[locale],
    seoDescription: source.seoDescription?.[locale],
    video: source.video && {
      src: source.video.src[locale],
      poster: source.video.poster,
      width: source.video.width,
      height: source.video.height,
      duration: source.video.duration,
      title: source.video.title[locale],
      description: source.video.description[locale],
      steps: source.video.steps[locale],
      posterAlt: source.video.posterAlt[locale],
    },
  };
}

export function getProjects(locale: Locale): Project[] {
  return projectSources.map((source) => resolveProject(source, locale));
}
