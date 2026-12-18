# 03 · Auditoría de la web anterior (https://atajolab.com.ar, rama `main`)

Capturas en [`screens/before/`](screens/before) (escritorio 1440 y móvil 390, pliegue y página completa). Medido el 11/12/2026 sobre el sitio publicado.

## Datos

| Página | Palabras | Alto (escritorio / móvil) | Imágenes |
| --- | --- | --- | --- |
| Inicio | **1.415** | 9.107 px / **15.144 px** | 10 |
| Proyectos | 207 | 2.390 px | 2 |
| Soluciones | 841 | 4.334 px | **0** |
| Herramientas | 468 | 3.153 px | 5 |
| Contacto | 246 | 1.826 px | 0 |

## Diagnóstico

1. **Se lee como cualquier SaaS.** Hero con tarjeta "¿Qué querés resolver?", insignias "Disponible / Próximamente", iconos de línea, esquinas muy redondeadas, verde corporativo sobre blanco. Nada distingue a AtajoLab de otra plantilla.
2. **Demasiado texto.** 1.415 palabras en la home y 15.000 px en móvil: es un documento, no una presentación. El visitante no ve el trabajo.
3. **El portfolio no existe como tal.** "Proyectos" muestra **dos** casos (Adhera y QR) en dos filas; las otras tres apps están en otra sección. No hay filtro, ni clasificación, ni los proyectos personales con capturas reales (SignalDesk, LegalAI).
4. **La oferta no está comunicada.** "Soluciones" lista seis necesidades genéricas con tarjetas idénticas y **cero imágenes**. Ausentes: IA, video, diseño, auditoría. Sin ejemplos reales por servicio.
5. **Sin estudio ni persona.** No aparece quién está detrás, ni LinkedIn/GitHub. Para reclutadores y responsables técnicos no hay perfil.
6. **Contacto de un solo canal.** Solo `mailto`, sin formulario ni punto de entrada desde cada servicio o proyecto.
7. **Sin movimiento con propósito**, sin showreel, sin transiciones.

## Lo que está bien y se conservó

- Datos y verificaciones de producto (precios públicos de Agendia, estados, disclaimers de Adhera).
- Arquitectura bilingüe con slugs propios, `hreflang`, canonical, sitemap, 404 bilingüe, export estático para Cloudflare Pages.
- Suite de pruebas (catálogo, i18n, export) y las 12 capturas reales de QR, Presupuestos, Costos, Agendia y Adhera.
- Marca: isotipo "A" y su verde.

## Riesgo SEO considerado

Todas las URL anteriores se conservan (verificado por prueba automática `legacy URL …`). El texto de la home cambió por completo: el posicionamiento pasa de "herramientas para tu negocio" a "estudio de tecnología y diseño". Ver el plan de [publicación](11-plan-de-publicacion-y-rollback.md) para monitorear el cambio de títulos y descripciones.
