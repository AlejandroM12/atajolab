import type { NavItem } from "../types/content";

export const site = {
  name: "AtajoLab",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://atajolab.com.ar").replace(/\/$/, ""),
  email: "contacto@atajolab.com.ar",
  /** International format without symbols (e.g. "5491112345678"). Empty until the number is confirmed: the UI hides WhatsApp. */
  whatsapp: "",
} as const;

/**
 * AtajoLab Shop: the online store of physical QR and NFC products. It runs on its own site.
 * The image is the store's official render (`public/hero.webp` in the store repository).
 */
/** Free public website audit (separate app on its own subdomain). */
export const audit = {
  url: "https://audit.atajolab.com.ar/",
} as const;

export const shop = {
  name: "AtajoLab Shop",
  url: "https://tienda.atajolab.com.ar/",
  image: { src: "/images/shop/productos-qr-nfc.webp", width: 1600, height: 1000 },
} as const;

/**
 * Social profiles. Leave empty until each URL is confirmed:
 * the footer only renders the ones listed here.
 */
export const socialLinks: NavItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/morelalejandro/" },
  { label: "GitHub", href: "https://github.com/AlejandroM12" },
];
