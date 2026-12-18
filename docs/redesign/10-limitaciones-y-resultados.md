# 10 · Resultados de pruebas, limitaciones y pendientes

## Resultados (11/12/2026)

| Verificación | Resultado |
| --- | --- |
| `eslint` / `tsc` | Sin errores |
| `next build` (export estático) | OK, 46 archivos de segmento |
| Unitarias | 58 OK |
| Export (`tests/export`) | 18 OK (URLs previas, sitemap, un h1 y alt por página, fallback sin JS) |
| E2E Playwright (escritorio + móvil) | 140 OK, 4 omitidas por viewport, 0 fallos |
| Accesibilidad (axe WCAG 2.2 A/AA) | 0 violaciones en 12 páginas + menú abierto |
| Movimiento reducido, gama baja, JS caído, 320 px, enlaces, formulario | Cubiertos por E2E |
| Lighthouse (servidor Brotli, similar a CDN) | Escritorio 100 / 98–100 / 100 / 100; móvil rendimiento 89–97, accesibilidad 98–100 (las páginas a 98 se corrigieron después con h2 ocultos; no se re-midió todo) |
| Lighthouse sin compresión (serve-out local) | Móvil 75–82: LCP afectado por 390 kB de JS sin comprimir |

Resultados crudos: `docs/redesign/lighthouse/`. Evidencias de interacción: `docs/redesign/evidence/*.webm`.

## Limitaciones

- **No hay WhatsApp**: el número no está confirmado (`site.whatsapp` vacío; la UI lo oculta).
- **No hay CV** publicado; el estudio dice "disponible a pedido".
- **El formulario no envía**: sitio estático; abre el cliente de correo.
- **Video**: portfolio audiovisual real inexistente; solo showreel generado (WebM, sin MP4 por falta de FFmpeg).
- Las páginas de producto (`/microapps/<slug>/`) conservan su composición anterior con los colores nuevos.
- Cobertura de NK Studio parcial (ver 01). Costos: verificar que `costos.atajolab.com.ar` esté desplegado.
- Código muerto: `src/data/services.ts` quedó sin uso en la UI (lo usan tests).
- `docs/redesign/` pesa ~20 MB por capturas y videos.
- Los cambios están en la rama sin commit.

## Siguiente iteración

1. Rediseñar páginas de producto y FAQ al nuevo lenguaje.
2. Casos de estudio de Agendia, Presupuestos y Costos.
3. Confirmar WhatsApp y CV; sumar muestras reales de video.
4. Re-medir Lighthouse completo tras el último ajuste.
