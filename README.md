# Grommet Lab · with-grommet

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Figormclven%2Fwith-grommet)

Ejemplo modernizado de [`with-grommet`](https://github.com/igormclven/with-grommet) para **Next.js 16 App Router**, **React 19**, **TypeScript** y **Grommet 2.60**. Conserva la esencia del ejemplo original de 2022 —el provider de Grommet y el SSR de styled-components— y lo amplía con una galería interactiva, un laboratorio de tema persistente, un explorador de datos con visualizaciones y pruebas en los tres motores de navegador de Playwright.

## Stack

- Node.js `26.15.1` y npm `12.2.3`
- Next.js `16.5.3` con App Router y Turbopack
- React y React DOM `19.3.1`
- TypeScript `7.1.2` en modo estricto
- Grommet `2.60.0`, `grommet-icons` `4.14.0` y styled-components `6.7.0`
- Vitest `5.1.2` + Testing Library + jsdom
- Playwright `1.66.1` en Chromium, Firefox y WebKit
- Oxlint `1.100.0` y Oxfmt `0.85.0`

## Rutas

| Ruta           | Contenido                                                                                                                                                                                                 |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | Portada con hero, vista previa del tema activo, guiño a «Grommet is awesome!», comparativa del código original frente a App Router y un panel renderizado en streaming con `<Suspense>` y `connection()`. |
| `/componentes` | Galería interactiva: layout y tipografía, formularios con validación, feedback y overlays, botones, menú, tabs, accordion y stepper.                                                                      |
| `/playground`  | Laboratorio de tema: modo claro/oscuro/sistema, cuatro paletas accesibles, densidad, radio, reducción de movimiento, persistencia, reset y snippet copiable.                                              |
| `/datos`       | Explorador de proyectos con `DataTable`, búsqueda, filtros, orden, paginación, `DataChart`, `Chart` y `WorldMap` sincronizado con la tabla.                                                               |

Estados incluidos: `loading.tsx`, `error.tsx`, `not-found.tsx` e `icon.svg`.

## Funcionalidades

- **Grommet real y tema propio:** `deepMerge(grommet, generate(...))` combina la escala de densidad con tokens de marca, radios, foco y mensajes en español.
- **Modo de color:** claro, oscuro y sistema con `matchMedia`; sin lecturas de `window` durante el render para evitar diferencias de hidratación.
- **Paletas con contraste AA:** cuatro acentos con variante clara y oscura; los botones primarios dejan que Grommet elija el color de texto de mayor contraste.
- **Laboratorio persistente:** preferencias validadas y guardadas en `localStorage` (`with-grommet:lab-settings`), restauración tras el montaje, reset y funcionamiento en memoria si el almacenamiento está bloqueado.
- **SSR de styled-components en App Router:** `StyledComponentsRegistry` recoge las reglas con `ServerStyleSheet` y las inyecta con `useServerInsertedHTML`, también dentro de chunks de `<Suspense>`.
- **Galería de componentes:** `Form`/`FormField` con validación, `Select`, `MaskedInput`, `DateInput`, `RangeInput`, `CheckBox`, `Layer` modal con foco y Escape, `Notification`, `Meter`, `Spinner`, `Skeleton`, `Tabs`, `Accordion`, `Menu` y `Stepper`.
- **Explorador de datos:** `DataTable` con orden, búsqueda y filtros; `DataChart` y `Chart` con resumen textual; `WorldMap` con marcadores accesibles que filtran por región.
- **Accesibilidad:** enlace de salto, landmarks, títulos jerárquicos, etiquetas en español, foco visible, cierre de overlays con Escape, roles de diálogo, regiones `aria-live` y respeto a `prefers-reduced-motion`.
- **Responsive:** diseño adaptable sin scroll horizontal desde 375 px.
- **Sin backend ni variables de entorno:** datos locales y deterministas, sin peticiones de red.

## Empezar

```bash
nvm use
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para servir el build de producción:

```bash
npm run build
npm run start
```

No se necesitan variables de entorno, base de datos, autenticación ni servicios externos.

## Scripts

| Script                 | Descripción                                                             |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con Turbopack.                                   |
| `npm run build`        | Compila el build de producción.                                         |
| `npm run start`        | Sirve el build de producción.                                           |
| `npm run typecheck`    | Genera tipos de rutas con `next typegen` y ejecuta `tsc --noEmit`.      |
| `npm run lint`         | Oxlint con reglas de TypeScript, React, Next.js y accesibilidad.        |
| `npm run format`       | Aplica Oxfmt.                                                           |
| `npm run format:check` | Comprueba el formato sin escribir.                                      |
| `npm run test`         | Pruebas unitarias y de componentes con Vitest.                          |
| `npm run test:watch`   | Vitest en modo observador.                                              |
| `npm run test:e2e`     | Playwright contra un build de producción en Chromium, Firefox y WebKit. |
| `npm run audit`        | Auditoría de dependencias con nivel moderado.                           |
| `npm run check`        | Formato, lint, tipos, pruebas y build.                                  |

## Arquitectura

```text
src/
  app/                         Rutas App Router, layout, estados, icono y globals.css
    layout.tsx                 Layout servidor: metadata + Registry + providers
    page.tsx                   Portada con streaming SSR
    componentes/page.tsx       Galería
    playground/page.tsx        Laboratorio de tema
    datos/page.tsx             Explorador de datos
  components/
    providers/
      styled-components-registry.tsx  "use client": ServerStyleSheet + useServerInsertedHTML
      theme-provider.tsx              "use client": preferencias, sistema y persistencia
      grommet-provider.tsx            "use client": Grommet + tema + mensajes
    layout/                    Header sticky, navegación y footer
    home/                      Hero, vista previa, código original y streaming
    showcase/                  Secciones de la galería y DemoCard
    playground/                Controles, vista previa y panel de código
    data/                      Explorador: filtros, tabla, gráficas y mapa
    states.tsx                 Carga, error y 404
  lib/
    theme.ts                   buildTheme, snippet y tokens de tema
    theme-settings.ts          Tipos, defaults, validación, parseo y paletas
    theme-context.tsx          Contexto y hook useTheme
    grommet-messages.ts        Mensajes de Grommet en español
    data.ts                    Dataset, filtros, orden y métricas
tests/                         Vitest + Testing Library
e2e/site.spec.ts               Playwright
```

### Grommet + Next.js App Router

- **Sin Pages Router ni Babel:** se eliminaron `pages/`, `.babelrc` y `babel-plugin-styled-components`. `next.config.ts` activa `compiler.styledComponents: true` y Next.js compila con Turbopack/SWC.
- **Registro de estilos:** `StyledComponentsRegistry` es un Client Component que crea un `ServerStyleSheet`, envuelve el árbol con `StyleSheetManager` en servidor y vuelca las etiquetas `<style data-styled>` con `useServerInsertedHTML`. En navegador devuelve los children sin envoltorio.
- **Server Components + islas cliente:** el layout y las páginas pueden exportar `metadata` y componer secciones servidor; todo componente que importa `grommet` o `grommet-icons` vive en un archivo `"use client"`, porque Grommet usa contextos y styled-components.
- **Tema sin parpadeo de hidratación:** el primer render usa siempre el tema por defecto en modo claro. Después del montaje se restauran las preferencias y se resuelve `prefers-color-scheme`; no se usa `themeMode="auto"` de Grommet porque lee `window.matchMedia` durante el render. El `<html>` recibe `data-theme-mode`, `data-motion` y `color-scheme` para CSS nativo.
- **Scroll normal del documento:** el `<Grommet>` no usa la prop `full`; así el scroll pertenece a la ventana y el header sticky y las capturas de página completa funcionan como en el resto del sitio.
- **Streaming real:** `page.tsx` usa `connection()` y un `<Suspense>` con `Skeleton` como fallback; el panel final incluye sus propias reglas de styled-components en el HTML transmitido.
- **Mensajes localizados:** `grommet-provider.tsx` pasa mensajes en español para Button, Calendar, DateInput, DataChart, DataTable, Form, FormField, Menu, Meter, Notification, Pagination (resumen), Select, Tabs, Tag, TextInput, FileInput, RangeSelector, Stepper y SkipLinks.
- **WorldMap:** los marcadores de `places` se renderizan en cliente mediante un efecto de Grommet; se usan como botones con `aria-label` y se evita `content`/drops flotantes para no ocultar el árbol principal con `aria-hidden`. El nombre de la región seleccionada se muestra fuera del SVG.

### Tema y tema oscuro

`buildTheme(settings)` combina:

1. `grommet` (tema base de la documentación) con `generate(baseSpacing, 6)` según la densidad:
   - Compacta: `20` → textos de 15 px y unidad de espaciado de 20 px.
   - Cómoda: `24` → escala por defecto de Grommet (18 px / 24 px).
   - Amplia: `28` → textos de 21 px y unidad de espaciado de 28 px.
2. Overrides de marca (`brand` y `focus` con variantes `light`/`dark`), radio de controles, botones, capas, drops, cards, dateInput, checkBox, tags y notificaciones.
3. Reducción de animación vía tema (`global.animation`) y CSS global con `data-motion="off"`.

Las paletas se definen con un color oscuro para modo claro (contraste ≥ 4.5 con blanco) y uno claro para modo oscuro (contraste ≥ 4.5 con negro); los tests unitarios calculan el contraste WCAG de las cuatro.

### Explorador de datos

- Dataset local de 14 proyectos con región, estado, avance, presupuesto y fecha.
- Búsqueda por nombre o equipo, filtro por estado y región, orden por columnas y paginación de 6 elementos con `Pagination`.
- `DataChart` de avance medio por región, `Chart` de distribución por estado y `WorldMap` con cuatro marcadores clicables.
- `filterProjects`, `sortProjects` y las métricas viven en `src/lib/data.ts` y están cubiertas por tests unitarios.

## Migración desde el ejemplo original

| Antes (2022)                                                       | Ahora                                                                                 |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Pages Router en JavaScript (`pages/_app.js`, `pages/_document.js`) | App Router con TypeScript estricto (`src/app/layout.tsx` + providers)                 |
| styled-components `^5.3.0` + `.babelrc`                            | styled-components `6.7.0` + `compiler.styledComponents` (Turbopack/SWC)               |
| `babel-plugin-styled-components`                                   | Eliminado; el registro SSR es un Client Component con `useServerInsertedHTML`         |
| `Grommet` con `grommet as grommetTheme`                            | `GrommetProvider` con tema propio, paletas, densidad, radios, mensajes y persistencia |
| React `^17.0.2`                                                    | React `19.3.1`                                                                        |
| Grommet `^2.5.5`                                                   | Grommet `2.60.0` + `grommet-icons` `4.14.0`                                           |
| `next: "latest"` (Next 12)                                         | Next.js `16.5.3` fijado                                                               |
| Landing mínima con un enlace                                       | Portada, galería, playground y explorador de datos                                    |
| Sin lockfile, tipos, lint, pruebas ni scripts de calidad           | `package-lock.json`, TypeScript, Oxlint, Oxfmt, Vitest, Playwright y `npm run check`  |

El texto original «Grommet is awesome!» y el enlace a `v2.grommet.io` se conservan en la portada y en la sección que compara el código de 2022 con la integración actual.

## Pruebas

```bash
npm run check
npm run test:e2e
```

- **Vitest + Testing Library:** 47 pruebas en 7 archivos que cubren ajustes y contraste de paletas, construcción del tema, snippet, `ThemeProvider` (restauración, JSON corrupto, almacenamiento bloqueado, modo sistema y reset), playground (controles, persistencia, copia con clipboard/fallback/error), formulario, `Layer`, notificaciones, menú, tabs, accordion, stepper, portada, estados, filtros/orden/paginación/mapa y estados vacíos.
- **Playwright:** 10 escenarios por navegador (30 ejecuciones) sobre el build de producción en Chromium, Firefox y WebKit. Comprueban errores de consola, navegación entre las cuatro rutas, HTML SSR con `data-styled` y el panel en streaming, formulario, capa modal con Escape y retorno de foco, notificaciones, menú, tabs, accordion, stepper, persistencia/restauración/reseteo del tema, copia del snippet, `prefers-color-scheme`, `prefers-reduced-motion`, explorador de datos con mapa, overflow horizontal a 375 px y página 404.

Para instalar los navegadores la primera vez:

```bash
npx playwright install chromium firefox webkit
```

En distribuciones Linux sin las dependencias del sistema para WebKit puede ser necesario ejecutar `npx playwright install-deps`. Playwright construye el proyecto y levanta la app en `127.0.0.1:3100`.

## Despliegue en Vercel

El proyecto no requiere variables de entorno ni backend. Vercel detecta Next.js y ejecuta `npm run build`. Las rutas `/componentes`, `/playground` y `/datos` son estáticas; `/` es dinámica porque usa `connection()` y streaming SSR para demostrar la inyección de estilos en chunks diferidos.

## Alcance y limitaciones

- Demo autocontenida: sin backend, autenticación, base de datos, CI ni módulo avanzado `Data`/`DataSearch`/`DataFilter`/`DataView`.
- El primer render siempre es claro para evitar mismatches de hidratación; si guardaste oscuro o tu sistema prefiere oscuro, el cambio se aplica inmediatamente después de montar (puede haber un destello breve).
- Grommet `2.60.0` mantiene en inglés algunas etiquetas ARIA internas de los controles de `Pagination` (por ejemplo, «Go to page 2»); el resumen y el resto de mensajes están en español.
- Los marcadores de `WorldMap` aparecen tras el montaje porque el componente los registra en un efecto; el HTML SSR incluye el mapa base y los datos de tabla.
- Se soportan navegadores modernos (Chrome/Edge 111+, Firefox 111+, Safari 16.4+), el rango mínimo de Next.js 16.

## Créditos

- [Grommet](https://v2.grommet.io/) y [HPE](https://www.hpe.com/), mantenedores de Grommet.
- [Next.js](https://nextjs.org) y el ejemplo original `with-grommet` de Vercel.
- [styled-components](https://styled-components.com/), [grommet-icons](https://icons.grommet.io/) y la documentación de [CSS-in-JS con App Router](https://nextjs.org/docs/app/guides/css-in-js).
