# 13 · Publicación y rollback (preparado, NO ejecutado)

Hosting real: **Cloudflare Pages** (confirmado por las cabeceras de `atajolab.com.ar`: `Server: cloudflare`, `x-frame-options`, `permissions-policy`; el sitio sirve `_headers` y `_redirects`). No hay Docker, Caddy ni variables de entorno de runtime: el sitio es un export estático (`out/`) y el formulario de contacto abre el correo del visitante (`mailto:`), sin backend.

## Qué se publica
- `bun run build` → `out/` (≈ 17 MB: HTML, JS/CSS con hash, 38 fotos de demo ≈ 2,4 MB, imágenes de productos, íconos, `og-es.png`, `og-en.png`, `manifest.webmanifest`, `sitemap.xml`, `robots.txt`, `_headers`, `_redirects`).
- No se publican: respaldos (`.snapshots/`), evidencias (`docs/redesign/*`), el showreel anterior, los prototipos del hero ni `brand/` (el kit de marca vive solo en el repositorio).
- Las 24 URLs del sitemap actual en producción siguen existiendo; se agregan 18 (Estudio, 7 áreas de servicio, SignalDesk, en ES y EN). La URL vieja de LegalAI (`/es/proyectos/legalai/`, `/en/projects/legalai/`) nunca estuvo en el sitemap: responde `301` al portfolio mediante `_redirects` y, en hosts sin ese archivo, con una página `noindex` con meta refresh.

## Antes de publicar (en este orden)
1. Revisión humana de la rama `redesign/nk-inspired` y del resultado de `bun run check`.
2. Decisiones pendientes: WhatsApp (oculto hasta confirmarlo), enlace al CV (no hay), licencias de las fotos (ver `docs/image-credits.txt`: Unsplash License; no incluye autorización de imagen de las personas que aparecen).
3. Commit en la rama, push y PR contra `main` (nada de esto se hizo).

## Publicación
1. Merge a `main` (o deploy manual: `bunx wrangler@4 pages deploy out --project-name atajolab`).
2. Cloudflare Pages construye con `bun install --frozen-lockfile && bun run build`, salida `out`, `BUN_VERSION=1.4.4`, `NODE_VERSION=22`.
3. Revisar primero la URL `*.pages.dev` del despliegue: `/es/`, `/en/`, `/es/proyectos/legalai/` (debe ir a `/es/proyectos/`), `/sitemap.xml`, `/og-es.png`, `/favicon.ico`, `/manifest.webmanifest`.
4. Promover a producción. Purgar caché de `atajolab.com.ar` solo si se ven archivos viejos (`/og.png`, `/icon.svg`).
5. Search Console: reenviar `https://atajolab.com.ar/sitemap.xml` y vigilar 2–4 semanas impresiones, títulos y 404.
6. Vistas previas sociales: forzar re-lectura en el depurador de Facebook/LinkedIn (las plataformas cachean la imagen anterior).

## Rollback
- Cloudflare Pages: **Deployments → despliegue anterior → Rollback to this deployment** (inmediato, sin migraciones ni datos).
- Git: `git revert -m 1 <merge>` en `main` y nuevo deploy.
- La versión previa íntegra está en `main` antes del merge; los respaldos locales están en `.snapshots/` (iteraciones 1 a 5 y el showreel anterior, `private-showreel/`).

## Lo que no se toca
Subdominios de las aplicaciones independientes (`qr.`, `adhera.`, `agenda.`, `costos.`, `tienda.`, correo/MX/SPF/DKIM): este despliegue solo los enlaza.
