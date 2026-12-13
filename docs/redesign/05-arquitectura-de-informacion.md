# 05 · Arquitectura de información

## Mapa

```
/es/                       Inicio
├─ /es/proyectos/          Portfolio (filtro por área) ─ 8 trabajos
│   └─ /es/proyectos/<slug>/   Casos: adhera, atajolab-qr, signaldesk (nuevo), legalai (nuevo)
├─ /es/soluciones/         Servicios (índice de 6 áreas)
│   └─ /es/soluciones/<área>/  Web · Software · IA · Diseño · Edición audiovisual · Auditoría (nuevas)
├─ /es/microapps/          Productos (división de productos; URL conservada)
│   └─ /es/microapps/<slug>/   Páginas de producto existentes
├─ /es/estudio/            Estudio (nueva)
├─ /es/contacto/           Contacto con formulario por área (rehecha)
└─ /es/preguntas-frecuentes/
```
Espejo en inglés con slugs propios: `/en/projects/`, `/en/solutions/<area>/`, `/en/microapps/`, `/en/studio/`, `/en/contact/`, `/en/faq/`. Cada página existe una vez por idioma con `hreflang` cruzado.

## Qué cambió y por qué

| Área pedida | Resultado | Justificación |
| --- | --- | --- |
| Inicio | Rehecho | Hero + showreel, banda de áreas, frase de posicionamiento, 6 proyectos, 6 servicios, productos, estudio, selector de brief |
| Proyectos | Rehecho con filtro | El portfolio pasa de 2 a 8 trabajos clasificados |
| Servicios | **6 áreas** en vez de 8 listas | Se agruparon "Productos digitales" y "Soluciones para negocios" en la división **Productos**; "Diseño y creatividad" absorbe piezas gráficas, presentaciones y redes. Evita saturar la home |
| Productos | Se conserva `/microapps/` | **No se rompen URLs**; solo cambia el rótulo visible ("Productos") |
| Estudio | Nueva | Perfil real de Alejandro Morel, sin equipo inventado |
| Contacto | Rehecha | WhatsApp (oculto hasta confirmar número), correo y formulario por área |

## Las seis áreas

| # | Área | Cubre |
| --- | --- | --- |
| 01 | Diseño y desarrollo web | institucionales, landings, tiendas, catálogos, portfolios, rediseños, micrositios, mantenimiento |
| 02 | Software y aplicaciones | a medida, web, SaaS, gestión/CRM, dashboards, APIs, digitalización, modernización (móvil: bajo consulta) |
| 03 | IA y automatización | asistentes, chatbots, agentes, automatizaciones, integraciones, documentos |
| 04 | Diseño y creatividad digital | UX/UI, productos digitales, piezas gráficas, material, presentaciones, redes |
| 05 | Edición audiovisual | reels/TikTok/Shorts, clips de streaming y podcasts, subtítulos dinámicos, publicitarios, demos, motion |
| 06 | Auditoría y optimización | SEO, rendimiento, accesibilidad, UX, tiendas, conversión, consultoría |
| — | **Productos** (división) | QR/NFC, turnos, presupuestos, costos, reseñas de Google, menús, plantillas, suscripciones |

## Flujos de conversión

1. Home → CTA "Contanos tu proyecto" (hero) o **selector de brief** (chips por área) → contacto con área y mensaje prearmados.
2. Página de servicio → "Consultar por este servicio" → `/contacto/?area=<id>`.
3. Caso de estudio → demo en vivo / producto / contacto final.
4. Contacto → "Preparar el correo" abre el cliente de correo con asunto y cuerpo armados (el sitio es estático: no hay backend ni se guarda nada).

## SEO preservado

- Ninguna URL previa desapareció (prueba `legacy URL …`).
- Metadatos nuevos con `canonical`, `hreflang`, Open Graph y JSON-LD (`Organization`, `WebSite`, `OnlineStore`, `Person`, `Service`).
- `sitemap.xml` incluye las 6 áreas × 2 idiomas, estudio y los casos nuevos.
- No hizo falta ninguna redirección 301 nueva.
