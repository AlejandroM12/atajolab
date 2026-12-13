# 04 · Dirección artística

## Idea

**"Diseño, código y movimiento."** AtajoLab es una persona que diseña, programa y anima. La web tiene que *demostrarlo* en vez de contarlo: la tipografía es el protagonista, el movimiento explica (no decora) y todo lo que se muestra es real.

La referencia (NK Studio) aporta el nivel: escala tipográfica extrema, ritmo oscuro/claro, un solo acento, menú que se siente como una pieza. La identidad es propia: otra familia, otra paleta de partida (la del isotipo) y un contenido que NK no podría mostrar (productos con URL propia, demos, proyectos personales rotulados con honestidad).

## Decisiones

| Tema | Decisión | Por qué |
| --- | --- | --- |
| Tipografía display | **Bricolage Grotesque** (OFL), peso 500, tracking −0,05em, interlineado 0,84 | Grotesca ancha y levemente irregular: tiene carácter a 180 px y no parece Inter/Geist. |
| Texto | **Instrument Sans** (OFL) | Compacta y neutra; deja que el display sea el protagonista. |
| Etiquetas | **JetBrains Mono** (OFL), mayúsculas, 12 px | Aporta tono técnico (numeración `(01)`, metadatos) sin iconografía genérica. |
| Color | Dos bandas: **papel** `#f3f2ec` y **oscuro** `#070908`; acento único **volt** `#7be04a` | Alterna ritmo como la referencia. El volt es el lima del isotipo, así que la marca ya existente *es* el acento. |
| Logo | Se conserva el isotipo "A" y la palabra; en el pie, el nombre gigante `Atajo`+`Lab` (Lab en volt) | Continuidad de marca; el pie funciona como firma. |
| Forma | Esquinas de 1–4 px, líneas finas, sin sombras salvo marcos de captura | "Exceso de bordes redondeados" estaba en la lista a evitar. |
| Imágenes | **Solo capturas reales** de productos y pantallas, más el showreel generado | Sin stock. Una agencia cualquiera no podría tener estas imágenes. |
| Iconografía | Ninguna como recurso visual. Flechas y glifos tipográficos | Evita el look SaaS genérico. |
| Degradados | Ninguno (la cuadrícula de fondo del hero usa líneas al 7 %) | Sin degradados sin criterio. |
| Texto | Titulares de 2–6 palabras; un párrafo de una o dos frases por sección | Pedido explícito de menos texto. |

## Cómo se evitó "parecer generado por IA"

- Sin tarjetas idénticas en grilla: servicios como **índice editorial** de filas numeradas con barrido de color; proyectos de a dos con **desfase vertical**; productos como lista con miniatura.
- Sin frases corporativas: el copy declara hechos ("Quien te escucha es quien diseña y programa", "No somos una empresa grande").
- Sin héroe con degradado ni orbes; el héroe es tipografía + el showreel con pantallas reales.

## Movimiento con propósito

| Efecto | Para qué |
| --- | --- |
| Líneas del titular que suben desde una máscara | Marca la jerarquía y hace "entrar" al visitante |
| Texto que se enciende palabra a palabra con el scroll | Obliga a leer la frase de posicionamiento |
| Showreel de pantallas reales con timecode | Demuestra calidad en segundos |
| Barrido volt en filas de servicios | Indica qué es enlace |
| Cursor volt con etiqueta ("Ver") | Anticipa la acción en tiles |
| Menú de pantalla completa con entrada escalonada | Es el "momento de marca" de la navegación |
| Transición de página (React `<ViewTransition>`) | Continuidad entre rutas |
| Encabezado que cambia de tono según la banda | Siempre legible sobre claro u oscuro |

## Accesibilidad del movimiento

`prefers-reduced-motion`, ahorro de datos y dispositivos de ≤2 núcleos/≤2 GB desactivan todo (el script de `<head>` decide antes del primer pintado). Un **watchdog** de 4 s vuelve a mostrar el contenido si el JavaScript de movimiento no carga.

## Autocrítica frente a la referencia

- Logra: composición tipográfica, ritmo de bandas, menú, proyectos, claridad comercial.
- Todavía no iguala: la **riqueza de imagen** (NK trabaja con fotografía y 3D de producción propia) y los **momentos inmersivos** (aurora/canvas). Es una decisión consciente: sin clientes ni sesiones fotográficas, la autenticidad es más valiosa que simular esa producción.
- Las páginas de producto heredadas (`/microapps/<slug>/`) aún conservan su composición de tarjetas con los nuevos colores; son la siguiente iteración ([10](10-limitaciones-y-pendientes.md)).
