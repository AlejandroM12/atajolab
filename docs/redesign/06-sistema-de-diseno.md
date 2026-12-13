# 06 · Sistema de diseño

Fuente de verdad: [`src/app/globals.css`](../../src/app/globals.css) y [`src/components/`](../../src/components).

## Tokens

| Token | Papel (`.tone-paper`) | Oscuro (`.tone-dark`) |
| --- | --- | --- |
| `--color-page` | `#f3f2ec` | `#070908` |
| `--color-ink` | `#0a0d0b` | `#f1f2ec` |
| `--color-ink-soft` | `#2a302d` | `#cfd4cd` |
| `--color-muted` | `#5a615d` (5,7:1) | `#9aa49c` (8:1) |
| `--color-line` | `#dcdbd2` | `#1f2723` |
| `--color-volt` / `--color-on-volt` | `#7be04a` / `#08140a` | igual |
| `--color-brand-600` (enlaces, énfasis) | `#0a6a43` | `#7be04a` |

Cada componente lee tokens, no colores: al poner un bloque dentro de `.tone-dark` se adapta solo (incluido el isotipo, cuyos degradados cambian por variables `--logo-*`). No hay selector de tema: el sitio tiene dos bandas, no dos modos.

## Escala tipográfica

| Utilidad | Tamaño | Uso |
| --- | --- | --- |
| `t-mega` | `clamp(3rem, 11vw, 11.5rem)`, 0,84 | Titular del héroe, nombre de caso |
| `t-xl` | `clamp(2.5rem, 8vw, 7.25rem)`, 0,9 | Títulos de sección y de página |
| `t-lg` | `clamp(1.9rem, 4.6vw, 4rem)`, 0,98 | Subtítulos, filas de servicio, frase de posicionamiento |
| `t-md` | `clamp(1.35rem, 2.2vw, 1.9rem)` | Nombres de proyecto, ítems |
| `label` | 12 px mono, mayúsculas, +0,08em | Numeración, metadatos, navegación |
| Cuerpo | Instrument Sans 16–20 px | Párrafos de una o dos frases |

## Componentes

- **Estructura**: `wrap` (ancho máx. 1600, gutter fluido), `PageHero`, `CtaBanner`, `Marquee`.
- **Navegación**: `SiteHeader` (cambia de tono según la banda), `MenuOverlay` (diálogo modal con foco atrapado), `NavLink` (`aria-current`), `LanguageSwitcher`.
- **Contenido**: `WorkTile`, `ServiceIndex`, `WorkFilter`, `BriefPicker`, `ContactForm`, `ReelStage`.
- **Movimiento**: `MotionScript` (decide antes del primer pintado), `MotionRoot` (un único controlador), `Lines`, `ScrubText`, `Reveal`.
- **Botones**: monoespaciados, sin redondeo; `primary` = volt.

## API de movimiento (solo atributos de datos, todo se renderiza en el servidor)

| Atributo | Efecto |
| --- | --- |
| `data-intro` | Entrada con CSS puro para lo que está sobre el pliegue (no espera a JavaScript: protege el LCP) |
| `data-reveal` | Sube y aparece al entrar en vista (IntersectionObserver) |
| `data-lines` | Cada línea sube desde su máscara |
| `data-clip` | La imagen se abre con `clip-path` |
| `data-scrub` | Las palabras pasan de `muted` a `ink` según el progreso (variable `--p`) |
| `data-parallax="0.08"` | Desplazamiento suave |
| `data-cursor="Ver"` | El cursor volt crece y muestra la etiqueta |

## Decisiones de tecnología

| Opción | Decisión | Razón |
| --- | --- | --- |
| **GSAP / ScrollTrigger** | No | ~70 kB para efectos que se logran con IntersectionObserver + variables CSS; mayor superficie y costo de TBT |
| **Motion (Framer)** | No | Se usa sobre todo para estado de componentes React; aquí todo es scroll y CSS |
| **Lenis** | No | Secuestra el scroll (riesgo de accesibilidad y de anclas/teclado) y ya hay `scroll-behavior: smooth`; el movimiento propio se apoya en scroll nativo |
| **View Transitions** | **Sí**, vía `<ViewTransition>` de React 19.3 | Sin dependencias; con `data-scroll-behavior="smooth"` Next restaura el scroll correctamente |
| **CSS + IntersectionObserver + un bucle rAF** | **Sí** | Cero dependencias nuevas; unos pocos kB de JS propio (un solo controlador) |
| **WebGL/Canvas** | No en el sitio; sí HTML+Playwright para el showreel | Fondos 3D sin función comercial son costo puro |
| `@axe-core/playwright` | Sí (dev) | Auditoría de accesibilidad automatizada en CI |

Dependencias de producción nuevas: **ninguna**. Tipografías propias servidas con `next/font` (sin petición a Google en runtime).

## Rendimiento y degradación

- Contenido visible sin JavaScript, con `prefers-reduced-motion`, con ahorro de datos y en dispositivos de gama baja.
- Watchdog de 4 s: si el controlador no responde, el contenido se muestra.
- El cursor personalizado solo existe con puntero fino; el cursor nativo nunca se oculta.
- Las imágenes son WebP ya optimizadas (≈100 kB o menos cada una).
