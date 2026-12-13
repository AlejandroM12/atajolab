# 01 · Investigación de NK Studio

Referencia elegida: <https://www.nk.studio/es>. Se investigó con Playwright (Chromium real, escritorio 1440×900 y móvil 390×844), sin copiar código, textos, imágenes ni videos. Todo el material crudo está en [`research/nk/`](research/nk) (capturas, hojas de contacto, `home-report.json`, `pages-report.json`, `interaction-report.json`, un video de la sesión).

## Cobertura (qué se vio y qué no)

| Área | Estado |
| --- | --- |
| Inicio (scroll completo, escritorio y móvil) | Visto |
| Proyectos (listado y filtros), caso IKEA (23.000 px de alto) | Visto |
| Servicios (índice) y Servicios › Digital | Visto |
| Estudio, Método, Impacto, Premios, Contacto (formulario completo) | Visto |
| Menú abierto, hover de tarjetas, transición entre páginas, cursor | Visto y medido |
| Programas, Ideas (detalle), Testimonios, FAQs, Clientes, Carreras, Archivo | **No capturados** (se infirió su rol desde el menú) |
| Cada proyecto premiado por separado | **No** analizado uno por uno: se estudió la página Premios y el caso IKEA como muestra de dirección creativa |

## Hallazgos técnicos medidos

- **Stack**: Next.js (App Router) con CSS utilitario, **Lenis** (`html.lenis`), `data-scroll-behavior="smooth"`, **7 `<canvas>`** en la home, un módulo **WASM**, `document.startViewTransition` disponible. 140 imágenes en la home (AVIF). Sin globals de GSAP/Three expuestos.
- **Grilla**: contenedor máx. 1440 px, 12 columnas, gutter 20 px, header 88 px, menú máx. 880 px.
- **Tipografía**: una sola familia (DM Sans, pesos 400–500). H1 **200 px / interlineado 160 px (0,8)**, H2 **100 px / 90 px**, tracking apenas negativo. La jerarquía se logra solo con tamaño y color: no hay negritas pesadas.
- **Color**: blanco y negro puros alternados por sección, **un único acento menta** (subrayados, puntos finales, "/" de la marca, botones). Segunda mitad de los titulares en gris ("Ideas. *Conocé cómo pensamos.*").
- **Rendimiento observado**: 7 respuestas 500 en consola, una imagen `fallback.png` de 1 MB. Es decir: la referencia no es perfecta técnicamente; el nivel a igualar es el de composición y movimiento, no el de sus errores.

## Estructura de la home (de arriba abajo)

1. Hero blanco: "Creamos impacto." a 200 px + una frase + un enlace subrayado menta.
2. Franja de logos de clientes.
3. Bloque de imagen con difuminado progresivo (blur-up).
4. "Damos claridad." → métricas → "Impulsamos marcas." (sección negra).
5. Logos de premios.
6. "Proyectos. *Ideas con impacto.*": tarjetas de a dos, cada una con etiqueta de programa, "CLIENTE (industria)" y una línea.
7. "Definimos el rumbo." sobre un fondo verde de aurora (canvas/video).
8. "Ideas." (cuatro piezas editoriales) → "Voces." (testimonios sobre fondo claro) → "Nos inspiran las personas." (fotos del equipo).
9. Pie con logo gigante `/nk`, newsletter y ~25 enlaces.

## Menú

- Escritorio: barra con 7 enlaces + "HABLEMOS"; al hacer scroll se reduce a "HABLEMOS | MENÚ".
- Al abrir: **panel negro a pantalla completa**, 8 entradas numeradas `(01)…(08)` en mayúsculas enormes con una línea de microcopy, fila inferior con correo, enlaces secundarios y selector de idioma. Entrada escalonada, "CERRAR ×" arriba.

## Movimiento

- Scroll suave inercial (Lenis).
- Titulares que entran por líneas; texto que pasa de gris a negro con el scroll.
- Imágenes que se revelan con difuminado.
- Hover de tarjetas de proyecto; cursor nativo (no hay cursor personalizado: `cursor` computado `auto`).
- `startViewTransition` disponible para transiciones entre páginas.

## Casos de estudio (muestra: IKEA)

Título largo con el cliente, tabla de metadatos (Año, Tipo de empresa, Etapa, Mercado), secciones "Punto de partida" y "El desafío" en dos columnas, y mucha imagen a sangre: composiciones, paletas, detalles. **1.048 palabras** en 23.000 px: el ritmo lo llevan las imágenes, no el texto.

## Contacto

Formulario por pasos ("1. Elegí un punto de partida" con 8 opciones, "2. Contanos más", "3. Inversión", "4. Presentate"), un campo trampa anti-spam (`website`), FAQ en acordeón y **cuatro casillas** de correo por motivo (Hola / Negocios / Talento / Prensa).

## Premios

Página con contador por plataforma (Awwwards 109, FWA 12, CSS DA 46, SBD 7, otros 54; 228 en total según el sitio) y la afirmación de ser "el estudio latinoamericano más premiado en Awwwards". Es una dirección creativa sostenida por 20+ años y clientes internacionales.

## Qué reinterpretamos y qué no

| Elemento | Decisión |
| --- | --- |
| Tipografía gigante como protagonista (200 px, interlineado 0,8) | **Sí**, con otra familia (Bricolage Grotesque) y otra escala |
| Secciones alternadas oscuro / claro con un solo acento | **Sí**, acento volt (el lima del isotipo de AtajoLab) en lugar del menta |
| Titulares con segunda mitad atenuada | **Sí** |
| Texto que se enciende con el scroll | **Sí**, con color (no opacidad) para mantener contraste AA |
| Menú de pantalla completa numerado | **Sí**, con foco atrapado, Escape y navegación por teclado |
| Tarjetas de proyecto de a dos con etiquetas | **Sí**, con capturas reales y clasificación honesta (producto propio / demo / personal) |
| Formulario por pasos con motivo | **Reinterpretado**: un solo paso con chips de área y mensaje prearmado (el sitio es estático) |
| Lenis (scroll inercial) | **No**: se justificó en [06](06-sistema-de-diseno.md#decisiones-de-tecnología) |
| Fondos de aurora/shader, 7 canvas, WASM | **No**: costo de rendimiento sin función comercial para AtajoLab |
| Logos de clientes, métricas, premios, testimonios, equipo con fotos | **No**: AtajoLab no los tiene; se prohíbe inventarlos |
| Cuatro casillas de correo | **No**: hay una sola casilla verificada |
| Banner de cookies | **No** hace falta: el sitio no usa cookies ni analítica |
