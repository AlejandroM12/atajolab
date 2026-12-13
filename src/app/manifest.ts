import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AtajoLab",
    short_name: "AtajoLab",
    description: "Estudio digital integral: web, software, IA, diseño y video.",
    start_url: "/es/",
    display: "browser",
    background_color: "#efeae0",
    theme_color: "#efeae0",
    icons: [
      { src: "/brand/atajolab-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/atajolab-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
