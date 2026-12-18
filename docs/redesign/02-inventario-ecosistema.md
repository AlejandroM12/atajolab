# 02 · Inventario del ecosistema AtajoLab

Relevado en `C:\Users\axel_\Projects\` (34 carpetas) y en este repositorio. **Se leyó README/estructura de los proyectos relevantes; no se auditó el código de todos.** Nada de lo local fue modificado y no se tocó ninguna base de datos ni servicio productivo.

## Clasificación (regla de la web: nunca mostrar algo como lo que no es)

### Productos propios (en uso, con sitio público)

| Producto | Repo local | Sitio | Material disponible | En la web nueva |
| --- | --- | --- | --- | --- |
| **AtajoLab QR** | `atajolab-google-qr`, `atajolab-qr-fix` | qr.atajolab.com.ar | 12 capturas (`public/images/microapps/atajolab-qr`), imágenes sociales ES/EN | Proyecto, producto, reel |
| **AtajoLab Presupuestos** | `presupuestos` | presupuestos.atajolab.com.ar | 3 capturas | Proyecto, producto, reel |
| **Calculadora de costos y precios** | `atajolab-costos` | costos.atajolab.com.ar | 5 capturas | Proyecto, producto |
| **Agendia** | `turnos-app` | agendia.atajolab.com.ar | 3 capturas; planes ARS 9.900 / 19.900 publicados en su sitio | Proyecto, producto, reel |
| **AtajoLab Shop** | `atajolab-shop` | tienda.atajolab.com.ar | render oficial | Proyecto, producto, reel |

> **Discrepancia a verificar antes de publicar**: el README de `atajolab-costos` dice "No desplegada. Dominio previsto: costos.atajolab.com.ar", pero el sitio actual (commit `6b6def2`) ya lo publica como disponible. La web nueva respeta el dato vigente del catálogo; confirmar que `costos.atajolab.com.ar` responde.

### Demo propia de desarrollo a medida

| Proyecto | Detalle |
| --- | --- |
| **Adhera** | Preentrevistas de afiliación + panel de asesores. Demo con **datos ficticios**, hospedada en un plan que se suspende (primera carga lenta). Se rotula "Demo propia" y conserva sus avisos. |

### Proyectos personales (portfolio técnico)

| Proyecto | Detalle | En la web |
| --- | --- | --- |
| **SignalDesk** | Consola de incidentes (Next.js + NestJS + PostgreSQL). Demo pública en Vercel con eventos sintéticos. | **Nuevo** caso de estudio |
| **LegalAI** | Preguntas sobre PDFs legales con cita verificada, local (Ollama, Qdrant). Demo pública con respuestas pregrabadas. Métricas propias documentadas con sus límites. | **Nuevo** caso de estudio (sin publicar cifras de evaluación) |
| `portfolio` / `rrhh-project` | Monorepo del portfolio personal de Alejandro Morel | Fuente del perfil (LinkedIn/GitHub) |

### Herramientas internas y experimentos (no se venden)

| Herramienta | Estado real | Uso |
| --- | --- | --- |
| **AtajoLab Web Auditor** (`web-auditor`, `audit`) | Local-first, motor de auditoría externa no intrusiva | Respalda el área *Auditoría*; **no se publica como producto** |
| **ContentForge** | Motor local de video vertical (FFmpeg, faster-whisper) derivado en parte de `gtavi-claudecode` (MIT) | Respalda el área *Video* como capacidad; sin muestras públicas |
| **StreamClipper** | MVP local; el propio README dice que la calidad con gameplay real **no está validada** | No se muestra como resultado |
| **ClipRadar** | App local para descubrir clips de Twitch | No se muestra |
| `reels-inmobiliarias-pack` | Pack de plantillas descargables (muestra) | Evidencia de *productos digitales*; sin publicar |
| `atajolab-demos` | Herramienta privada para enviar demos a prospectos y medir si las exploraron | **Privada**; contiene demos de prospectos con nombres reales (`kadosh-automotores`, `polaris-medico`, `camara-formosa`, `ponte-propiedades`). **No se usan** ni se nombran |
| `atajolab-real-estate-demo` | Demo conceptual sobre una auditoría de un portal inmobiliario real (tercero) | **No se usa**: nombra a un tercero |
| `atajolab-commercial` | Kit comercial **privado** (propuestas por empresa, firmas) | **No se usa** |
| `maxxi-tattoo`, `vrossoc-tienda`, `pos-market` | Webs/apps Next.js de terceros o pruebas; no está claro si son trabajos para clientes | **No se usan** sin confirmación del dueño del proyecto |
| `legal-ai-skill`, `signaldesk-next-security`, `ai-job-search`, `capacitacion`, `negocios-digitales`, `atajolab-revision-plantillas`, `audit-private-backup`, `gtavi-claudecode`, `atajolab-marketing` | Listados, no auditados a fondo | Sin uso |

### Material de marca y marketing reutilizado

- `public/brand/*` (isotipo, logos claro/oscuro): conservado.
- `marketing/social/` (carpeta **sin versionar**, ajena a este trabajo): campaña "negocios" con plantillas de redes; no se tocó.

## Recursos audiovisuales existentes

No hay material audiovisual propio publicable de AtajoLab. Lo hallado:
- `atajolab-demos/evidence/*/navegacion-*.webm`: grabaciones de demos **de prospectos** (privadas).
- `contentforge/assets/library/apollo11-*.mp4` y `data/footage`: material de NASA/pruebas de terceros; **no se usa** (licencia y relevancia no verificadas).
- Por eso el showreel se **generó** (ver [07](07-recursos-generados.md)).

## Servicios: qué se puede ofrecer hoy

| Área | Respaldo real | Decisión |
| --- | --- | --- |
| Web | AtajoLab Shop, páginas de productos, este sitio | Publicar |
| Software | Agendia, Adhera, Presupuestos, SignalDesk | Publicar. **Apps móviles**: perfil React Native declarado en el portfolio pero sin caso → "bajo consulta", dicho en la página |
| IA y automatización | LegalAI, asistencia verificable de SignalDesk, flujos conversacionales de Adhera | Publicar con nota: los ejemplos son propios, no de clientes |
| Diseño digital | Diseño de las cinco apps, piezas del generador QR | Publicar |
| Edición audiovisual | Herramientas propias (ContentForge/StreamClipper) y showreel generado | **Publicar con reserva**: la página aclara que el portfolio de video está en preparación |
| Auditoría | Web Auditor interno, auditorías hechas durante este rediseño | Publicar; herramienta interna, no a la venta |
| Productos / soluciones para negocios | QR, turnos, presupuestos, costos, Shop (QR/NFC, menús, reseñas de Google) | División **Productos** |
