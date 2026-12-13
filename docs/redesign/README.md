# Rediseño de AtajoLab (rama `redesign/nk-inspired`)

Índice: 01 investigación NK · 02 inventario · 03 auditoría actual · 04 dirección artística · 05 arquitectura · 06 sistema de diseño · 07 recursos generados · 09 comparación · 10 resultados y limitaciones · 11 publicación y rollback (no ejecutado).

Ver la web: `bun run dev` → http://localhost:3000. Producción local: `bun run build && bun run preview`.

## Lighthouse final (servidor con Brotli)

Escritorio: rendimiento 100 en las 10 páginas; accesibilidad 100 salvo `/es/proyectos/` y `/es/soluciones/` (98, auditoría `heading-order` aún reportada pese al `h2` oculto añadido: pendiente de revisar).
Móvil: rendimiento 90–96, accesibilidad 98–100, mejores prácticas y SEO 100.

Sustituye las cifras móviles del doc 10 (89–97).
