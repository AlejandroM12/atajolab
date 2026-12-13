# 12 · Segunda iteración: dirección artística y posicionamiento

Estado: exploración + Home y servicios reconstruidos. **No consolidada**: sin validación exhaustiva (a propósito), sin commit. La primera iteración queda recuperable en `.snapshots/iteration-1-source.tar.gz` (fuentes) y en `docs/redesign/review/` (capturas).

## 1. Diagnóstico de la primera iteración
Protagonismo de apps y capturas de dashboards; héroe y showreel como demostración de software; servicios como lista de títulos; identidad negro/verde/monoespaciada "de programador"; frases centradas en "una persona"; sin recursos originales; móvil correcto pero sin sorpresa.

## 2. Nueva dirección
Estudio creativo-tecnológico. Papel cálido `#efeae0`, tinta `#0e0e10`, **naranja señal** `#ff5a1f` y **ultramarino** `#3b2bff` como bloques de color; isotipo en tinta con pliegue naranja y base ultramarina; tipografía display Bricolage + Instrument Sans (sin monoespaciada); formas planas, ilustración propia por servicio. Las capturas pasan a ser contenido secundario.

## 3. Tres exploraciones de hero (prototipos funcionales)
URLs locales: `/explore/hero-a.html`, `/explore/hero-b.html`, `/explore/hero-c.html` (capturas en `iter2/explore/`).

| | A · Tipografía viva | B · Flujo procedural | C · Marca 3D (three.js) |
| --- | --- | --- | --- |
| Mecanismo | Letras cuyo peso y elevación siguen el cursor; el verbo final rota (webs, apps, marcas, videos…) | Canvas: seis nodos de servicio alimentan un núcleo; partículas y líneas se curvan con el cursor | Isotipo extruido en 3D desde las rutas SVG, luces, etiquetas orbitando |
| Impacto | Alto, inmediato | Medio-alto | Potencial alto, **mal encuadrado** en el prototipo |
| Claridad comercial | Muy alta ("Diseñamos webs.") | Media (metáfora de red) | Baja: el 3D tapa el mensaje |
| Originalidad | Media-alta | Media (parece diagrama) | Alta si se afina |
| Móvil / rendimiento | Excelente, sin dependencias | Bueno | Costoso: ~1,3 MB de three.js y WebGL en gama baja |
| Extensible al sitio | Sí: la tipografía viva ya es la identidad | Parcial | Requiere pipeline 3D |

**Elegido: A**, por claridad comercial, costo cero de rendimiento y porque convierte la tipografía —el eje de la marca— en el recurso interactivo. De B se rescató la idea de flujo en la ilustración de IA; C se descarta para esta etapa (three.js queda solo en `public/explore`, no en el bundle del sitio; la dependencia `three` en `package.json` puede retirarse).

## 4. Qué se construyó
- **Home**: héroe cinético; cinta ultramarina; **capacidades antes que proyectos** (bento de 6 teselas con ilustración animada propia: web, software, IA, diseño, video, auditoría); frase de posicionamiento; **Laboratorio** (demostraciones conceptuales interactivas: flujo de automatización y tipografía en movimiento, rotuladas como no-clientes); solo **3 proyectos**; productos en una tira compacta; estudio sin "una persona"; cierre naranja con selector de consulta.
- **Páginas de servicio**: encabezado a color con la ilustración del área; la de **Edición audiovisual** suma los dos cortes del showreel (16:9 y **vertical 9:16**).
- **Showreel v2** (`/reel/`, `?v=1` vertical): tipografía cinética, campos de color, una ilustración por capacidad, subtítulos dinámicos y un único fragmento corto de proyectos. WebM horizontal y vertical + VTT.
- Copy: eliminados "Una persona, todo el oficio", "Quien te escucha es quien diseña y programa" y "Cosas reales, con capturas reales".

## 5. Autocrítica
- Las ilustraciones son planas y limpias pero aún esquemáticas; falta producción de mayor riqueza (3D de producto, fotografía, motion con narrativa).
- No hay material audiovisual de clientes: todo el video es conceptual y está rotulado.
- Páginas de portfolio, productos, FAQ, estudio y contacto solo heredan la paleta; **no** tienen aún la personalidad de la Home.
- Móvil: héroe tipográfico fuerte, pero el resto de la Home es la adaptación del escritorio.

## 6. Pendientes (no resueltos en esta etapa)
Heading-order en proyectos/soluciones · documento 08 · actualizar documento 10 · rediseño de páginas de producto y FAQ · pruebas E2E y export **desactualizadas** (textos y estructura cambiaron: fallarán hasta actualizarlas) · menú con previsualizaciones · Lighthouse/axe sobre la nueva Home · WhatsApp y CV (sin datos) · commit.
