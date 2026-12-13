# 07 · Recursos visuales y audiovisuales generados

Todo es propio o de licencia verificada. **No se usó ningún recurso de NK Studio ni material externo sin licencia.**

| Recurso | Dónde | Cómo se generó | Licencia / origen |
| --- | --- | --- | --- |
| **Showreel interactivo** (8 escenas, 33 s) | [`public/reel/index.html`](../../public/reel/index.html) → `/reel/` (noindex) | HTML + CSS + 40 líneas de JS; línea de tiempo determinística, escala a cualquier pantalla, con modo manual si hay movimiento reducido | Propio |
| **Showreel en video** | [`public/video/showreel.webm`](../../public/video/showreel.webm) (3,3 MB, 1280×720, sin audio) + `showreel-poster.webp` | `node scripts/render-showreel.mjs` graba la página anterior con Playwright (`recordVideo`) | Propio |
| **Subtítulos / descripción** | `public/video/showreel.es.vtt`, `showreel.en.vtt` | Pista `captions` con la descripción de cada escena y aviso "sin audio" | Propio |
| **Showreel en la home** | `ReelStage` | Pantallas reales de 6 productos dentro de marcos de dispositivo, con timecode, progreso y controles (pausa, salto) | Capturas propias |
| **Capturas de proyectos nuevos** | `public/images/projects/signaldesk/`, `legalai/` | Convertidas a WebP desde `signaldesk/docs/dashboard.png` y `legal-ai/docs/screenshots/*` (datos sintéticos/ficticios) | Propias |
| **Tipografías** | `public/fonts/` (para el showreel) y `next/font` (sitio) | Bricolage Grotesque, Instrument Sans, JetBrains Mono | **SIL OFL 1.1** |
| **Cuadrícula de fondo y marquee** | CSS | Líneas de 1 px al 7 % de la tinta; cinta de texto | Propio |
| **Capturas de NK Studio** | `docs/redesign/research/nk/` | Solo para análisis interno; **no** se publican con el sitio | Material de terceros, uso de investigación |

## Escenas del showreel

1. Título: "Diseño, código y movimiento."
2. **Web**: AtajoLab Shop.
3. **Software**: Agendia y Adhera.
4. **IA**: LegalAI con su cita verificada.
5. **Diseño**: ejemplos creados con AtajoLab QR.
6. **Video**: teléfono vertical con forma de onda generada y **subtítulos dinámicos** palabra a palabra (demostración de la técnica, sin imágenes ni audio de terceros).
7. **Auditoría**: lista de verificación animada (sin cifras inventadas).
8. Cierre con el correo y el sitio.

## Reproducir

```bash
node scripts/render-showreel.mjs     # regenera public/video/showreel.webm y el póster
```

## Pendientes de producción

- **Formato MP4/H.264**: el entorno no tiene FFmpeg y el codificador de Playwright solo produce WebM (VP8). Si se quiere MP4 para redes, convertir con FFmpeg.
- **Mockups de dispositivos 3D / Remotion / WebGL**: evaluados y descartados para esta primera versión (costo sin función comercial); el marco de dispositivo es CSS.
- Ejemplos de edición real (reels de clientes) **no existen todavía**: la página del servicio lo dice.
