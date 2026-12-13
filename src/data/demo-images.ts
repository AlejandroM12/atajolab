export type SkinId = "moda" | "gastronomia" | "inmobiliarias" | "salud" | "retail" | "creadores";

/** Photographs of each demo (Unsplash licence, see docs/image-credits.txt). Used to warm the cache one sector ahead. */
export const skinImages: Record<SkinId, string[]> = {
  moda: ["m-coat", "m-knit", "m-shirts"],
  gastronomia: ["g-room", "g-salad", "g-grill", "g-pizza", "g-pasta", "g-cake", "g-pancakes"],
  inmobiliarias: ["i-pool", "i-modern", "i-night"],
  salud: ["s-doc", "s-doc2", "s-care"],
  retail: ["r-oil", "r-phones", "r-watch", "r-sneaker", "r-glasses", "r-cream"],
  creadores: ["c-music", "c-mic", "c-camera", "c-edit"],
};
