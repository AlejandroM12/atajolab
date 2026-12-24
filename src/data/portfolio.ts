import type { Locale } from "../i18n/config";

/**
 * Commercial portfolio: demonstrations and proposals AtajoLab built for four sectors,
 * plus Alquilo Formosa, an own product kept apart from them.
 *
 * Rules: none of these is a hired client, so proposals are named by sector and the
 * screenshots are cropped to leave third-party logos out. No private demo links,
 * tokens, quotes or testimonials belong here.
 */
export type PortfolioSector = "automotive" | "sports" | "realEstate" | "health";

interface L {
  es: string;
  en: string;
}

export interface PortfolioImage {
  src: string;
  width: number;
  height: number;
}

interface PortfolioItemSource {
  id: PortfolioSector;
  image: PortfolioImage;
  sector: L;
  title: L;
  description: L;
  highlights: { es: string[]; en: string[] };
  alt: L;
}

export interface PortfolioItem {
  id: string;
  image: PortfolioImage;
  sector: string;
  title: string;
  description: string;
  highlights: string[];
  alt: string;
}

const image = (name: string): PortfolioImage => ({ src: `/images/portfolio/${name}.webp`, width: 1200, height: 667 });

const itemSources: PortfolioItemSource[] = [
  {
    id: "automotive",
    image: image("automotor"),
    sector: { es: "Automotor", en: "Automotive" },
    title: { es: "Sitio y panel para una concesionaria", en: "Website and dashboard for a car dealership" },
    description: {
      es: "Catálogo de autos y motos con filtros, ficha por unidad, financiación, permuta y consultas, más un panel para cargar y publicar unidades.",
      en: "Car and motorbike catalog with filters, a page per unit, financing, trade-ins and enquiries, plus a dashboard to add and publish units.",
    },
    highlights: { es: ["Catálogo con filtros", "Fichas por unidad", "Panel de gestión"], en: ["Filtered catalog", "Unit pages", "Management dashboard"] },
    alt: {
      es: "Catálogo de una concesionaria con filtros por marca, modelo y condición, y tarjetas de autos con precio.",
      en: "A dealership catalog with brand, model and condition filters and car cards with prices.",
    },
  },
  {
    id: "sports",
    image: image("deportivo"),
    sector: { es: "Deportivo", en: "Sports" },
    title: { es: "Portal y panel para un club deportivo", en: "Portal and dashboard for a sports club" },
    description: {
      es: "Noticias, plantel, partidos, posiciones y disciplinas en un portal público, con un panel para que el club actualice el contenido sin tocar código.",
      en: "News, squad, matches, standings and disciplines in a public portal, with a dashboard so the club can update content without touching code.",
    },
    highlights: { es: ["Noticias y comunicados", "Plantel y partidos", "Panel para el club"], en: ["News and announcements", "Squad and matches", "Club dashboard"] },
    alt: {
      es: "Panel de contenidos de un club deportivo con la portada editable a la izquierda y su vista previa en el portal a la derecha.",
      en: "Content dashboard of a sports club with the editable front page on the left and its portal preview on the right.",
    },
  },
  {
    id: "realEstate",
    image: image("inmobiliario"),
    sector: { es: "Inmobiliario", en: "Real estate" },
    title: { es: "Sitio para una inmobiliaria", en: "Website for a real estate agency" },
    description: {
      es: "Propiedades en venta y alquiler con filtros por tipo, valor y localidad, fichas con galería y consulta directa por formulario o WhatsApp.",
      en: "Properties for sale and rent with filters by type, price and area, listings with a gallery and direct enquiries by form or WhatsApp.",
    },
    highlights: { es: ["Filtros de búsqueda", "Fichas con galería", "Consulta por WhatsApp"], en: ["Search filters", "Gallery listings", "WhatsApp enquiries"] },
    alt: {
      es: "Listado de propiedades en venta con filtros laterales y tarjetas de casas y departamentos con precio.",
      en: "Listing of properties for sale with side filters and cards of houses and apartments with prices.",
    },
  },
  {
    id: "health",
    image: image("salud"),
    sector: { es: "Salud", en: "Health" },
    title: { es: "Sitio con turnos para un centro médico", en: "Website with appointments for a medical center" },
    description: {
      es: "Especialidades, profesionales, telemedicina y pedido de turnos paso a paso, con un panel para gestionar agenda, solicitudes y recordatorios.",
      en: "Specialties, doctors, telemedicine and step-by-step appointment requests, with a dashboard to manage the schedule, requests and reminders.",
    },
    highlights: { es: ["Pedido de turnos", "Telemedicina", "Gestión de agenda"], en: ["Appointment requests", "Telemedicine", "Schedule management"] },
    alt: {
      es: "Portada de un centro médico con el botón para pedir turno, el próximo horario disponible y una fotografía ilustrativa de una consulta.",
      en: "Home page of a medical center with the appointment button, the next available slot and an illustrative photo of a consultation.",
    },
  },
];

export interface PortfolioCopy {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  note: string;
  proposalBadge: string;
  dot: string;
  pause: string;
  play: string;
  railLabel: string;
  cta: string;
  ownLabel: string;
  own: {
    name: string;
    badge: string;
    description: string;
    highlights: string[];
    cta: string;
    href: string;
    alt: string;
    image: PortfolioImage;
  };
}

const copy: Record<Locale, PortfolioCopy> = {
  es: {
    eyebrow: "Proyectos seleccionados",
    titleLead: "Ideas convertidas en",
    titleAccent: "soluciones digitales.",
    note: "Propuestas que armamos para distintos sectores. Son demostraciones de nuestro trabajo, con datos de muestra.",
    proposalBadge: "Propuesta digital",
    dot: "Ir al proyecto {n} de {total}",
    pause: "Pausar desplazamiento automático",
    play: "Reanudar desplazamiento automático",
    railLabel: "Propuestas y demostraciones por sector",
    cta: "Quiero algo así",
    ownLabel: "Producto propio",
    own: {
      name: "Alquilo Formosa",
      badge: "Producto propio de AtajoLab",
      description:
        "Buscador de alquileres de Formosa Capital con mapa, filtros por barrio, precio y ambientes, favoritos, comparador y publicación de avisos para particulares e inmobiliarias.",
      highlights: ["Mapa de Formosa Capital", "Favoritos y comparador", "Publicación de avisos"],
      cta: "Explorar plataforma",
      href: "https://alquileres.atajolab.com.ar",
      alt: "Alquilo Formosa: listado de alquileres con filtros rápidos y un mapa de Formosa Capital con precios.",
      image: image("alquilo-formosa"),
    },
  },
  en: {
    eyebrow: "Selected projects",
    titleLead: "Ideas turned into",
    titleAccent: "digital solutions.",
    note: "Proposals we built for different sectors. They are demonstrations of our work, with sample data.",
    proposalBadge: "Digital proposal",
    dot: "Go to project {n} of {total}",
    pause: "Pause autoplay",
    play: "Resume autoplay",
    railLabel: "Proposals and demonstrations by sector",
    cta: "I want something like this",
    ownLabel: "Own product",
    own: {
      name: "Alquilo Formosa",
      badge: "An AtajoLab product",
      description:
        "A rental search for Formosa city with a map, filters by neighborhood, price and rooms, favorites, a comparison tool and listing publishing for owners and agencies.",
      highlights: ["Map of Formosa city", "Favorites and comparison", "Listing publishing"],
      cta: "Explore the platform",
      href: "https://alquileres.atajolab.com.ar",
      alt: "Alquilo Formosa: rental listings with quick filters and a map of Formosa city with prices.",
      image: image("alquilo-formosa"),
    },
  },
};

export function getPortfolioCopy(locale: Locale): PortfolioCopy {
  return copy[locale];
}

export function getPortfolioItems(locale: Locale): PortfolioItem[] {
  return itemSources.map((s) => ({
    id: s.id,
    image: s.image,
    sector: s.sector[locale],
    title: s.title[locale],
    description: s.description[locale],
    highlights: s.highlights[locale],
    alt: s.alt[locale],
  }));
}
