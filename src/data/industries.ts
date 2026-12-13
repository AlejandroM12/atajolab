import type { Locale, Localized } from "../i18n/config";
import type { AreaId } from "./studio";

/** Sectors we adapt our services to. Concrete examples only; no client claims. */
export interface IndustrySource {
  id: string;
  name: Localized<string>;
  areas: AreaId[];
  items: Localized<string[]>;
}

export const industrySources: IndustrySource[] = [
  { id: "gastronomia", name: { es: "Gastronomía", en: "Food & hospitality" }, areas: ["web", "software", "ia", "video"], items: { es: ["Sitio con menú digital", "Reservas y pedidos online", "Respuestas automáticas por WhatsApp", "Reels y videos de platos"], en: ["Website with digital menu", "Online bookings and orders", "Automatic WhatsApp replies", "Reels and dish videos"] } },
  { id: "salud", name: { es: "Salud", en: "Health" }, areas: ["web", "software", "ia"], items: { es: ["Sitio profesional", "Turnos online y recordatorios", "Herramientas de gestión interna", "Automatización de consultas"], en: ["Professional website", "Online appointments and reminders", "Internal management tools", "Inquiry automation"] } },
  { id: "profesionales", name: { es: "Profesionales independientes", en: "Independent professionals" }, areas: ["web", "software", "diseno"], items: { es: ["Sitio y portfolio personal", "Agenda y presupuestos online", "Seguimiento de clientes", "Contenido para redes"], en: ["Personal site and portfolio", "Online scheduling and quotes", "Client follow-up", "Social media content"] } },
  { id: "inmobiliarias", name: { es: "Inmobiliarias", en: "Real estate" }, areas: ["web", "software", "ia", "video"], items: { es: ["Sitio de propiedades con filtros", "Catálogo y fichas", "Sistema interno de consultas", "Videos y piezas promocionales"], en: ["Property site with filters", "Catalog and listings", "Internal inquiry system", "Promotional videos and pieces"] } },
  { id: "arquitectura", name: { es: "Arquitectura y diseño", en: "Architecture & design" }, areas: ["web", "diseno", "video"], items: { es: ["Portfolio visual interactivo", "Presentaciones de proyectos", "Videos de obra y recorridos", "Gestión de clientes y obras"], en: ["Interactive visual portfolio", "Project presentations", "Site and walkthrough videos", "Client and project management"] } },
  { id: "moda", name: { es: "Moda e indumentaria", en: "Fashion" }, areas: ["web", "diseno", "ia", "video"], items: { es: ["Tienda online y catálogo", "Lookbook editorial", "Automatización de stock y pedidos", "Contenido para redes"], en: ["Online store and catalog", "Editorial lookbook", "Stock and order automation", "Social media content"] } },
  { id: "belleza", name: { es: "Belleza y estética", en: "Beauty" }, areas: ["web", "software", "diseno", "video"], items: { es: ["Sitio con turnos online", "Catálogo de servicios", "Recordatorios automáticos", "Reels y piezas gráficas"], en: ["Website with online booking", "Service catalog", "Automatic reminders", "Reels and graphic pieces"] } },
  { id: "retail", name: { es: "Comercio y retail", en: "Retail" }, areas: ["web", "software", "ia"], items: { es: ["Tienda online", "Catálogo digital", "Sistema de stock y ventas", "Integración con tus herramientas"], en: ["Online store", "Digital catalog", "Stock and sales system", "Integration with your tools"] } },
  { id: "turismo", name: { es: "Turismo y hotelería", en: "Travel & hotels" }, areas: ["web", "ia", "video"], items: { es: ["Sitio con reservas", "Recorridos y experiencias digitales", "Asistente para consultas", "Video promocional"], en: ["Website with bookings", "Digital tours and experiences", "Inquiry assistant", "Promotional video"] } },
  { id: "educacion", name: { es: "Educación", en: "Education" }, areas: ["web", "software", "video"], items: { es: ["Sitio institucional", "Inscripciones online", "Material descargable y plantillas", "Videos y clips de clases"], en: ["Institutional website", "Online enrollment", "Downloadable material and templates", "Class videos and clips"] } },
  { id: "empresas", name: { es: "Empresas", en: "Companies" }, areas: ["software", "ia", "auditoria"], items: { es: ["Software a medida", "Digitalización de procesos", "Integraciones y APIs", "IA y automatización"], en: ["Custom software", "Process digitization", "Integrations and APIs", "AI and automation"] } },
  { id: "industria", name: { es: "Industria y producción", en: "Industry & manufacturing" }, areas: ["software", "ia", "auditoria"], items: { es: ["Paneles de control", "Planillas pasadas a sistema", "Catálogos técnicos", "Reportes automáticos"], en: ["Control dashboards", "Spreadsheets turned into systems", "Technical catalogs", "Automatic reports"] } },
  { id: "startups", name: { es: "Startups", en: "Startups" }, areas: ["software", "diseno", "web", "ia"], items: { es: ["MVP y producto digital", "Landing de lanzamiento", "Diseño UX/UI", "Automatización temprana"], en: ["MVP and digital product", "Launch landing page", "UX/UI design", "Early automation"] } },
  { id: "emprendedores", name: { es: "Emprendedores", en: "Entrepreneurs" }, areas: ["web", "diseno", "software"], items: { es: ["Sitio o tienda para empezar", "Identidad visual", "Piezas para redes", "Herramientas para ordenar el negocio"], en: ["A site or store to start", "Visual identity", "Pieces for social media", "Tools to organize the business"] } },
  { id: "creadores", name: { es: "Creadores de contenido", en: "Content creators" }, areas: ["video", "web", "diseno"], items: { es: ["Edición de videos y clips", "Subtítulos dinámicos", "Sitio personal", "Productos digitales"], en: ["Video and clip editing", "Dynamic subtitles", "Personal site", "Digital products"] } },
];

export function getIndustries(locale: Locale) {
  return industrySources.map((i) => ({ id: i.id, name: i.name[locale], areas: i.areas, items: i.items[locale] }));
}
