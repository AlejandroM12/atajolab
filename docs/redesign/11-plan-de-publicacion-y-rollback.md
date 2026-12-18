# 11 · Plan de publicación y rollback (NO ejecutado)

## Publicación
1. Commitear la rama `redesign/nk-inspired` y abrir PR contra `main`; revisión humana.
2. `bun run check` (lint, tipos, unitarias, build, export, E2E) en CI.
3. Confirmar: número de WhatsApp (opcional), CV, estado de `costos.atajolab.com.ar`.
4. Desplegar primero como *preview* de Cloudflare Pages y revisar `/es/`, `/en/`, `/sitemap.xml`, `/reel/`.
5. Merge a `main` → deploy de producción según `docs/DEPLOY.md`.
6. Enviar el sitemap nuevo a Search Console y vigilar 2–4 semanas títulos, impresiones y 404.

## Rollback
- La versión anterior está íntegra en `main` (antes del merge). Para volver: revertir el merge en `main` (`git revert -m 1 <merge>`) y redeploy, o en Cloudflare Pages reactivar el despliegue anterior ("Rollback to this deployment").
- No hay migraciones ni datos: el sitio es estático, el rollback es inmediato.
- Ninguna URL previa fue eliminada ni requirió redirecciones nuevas.
