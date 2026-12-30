"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Anchor,
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CheckBox,
  Heading,
  Meter,
  Paragraph,
  Tag,
  Text,
} from "grommet";
import { Analytics, Apps, Brush, Code, Database, FormNext, SettingsOption } from "grommet-icons";
import { useTheme } from "@/lib/theme-context";
import { THEME_MODE_LABELS, getAccent, getDensity, getRadius } from "@/lib/theme-settings";
import { useMemo, useState } from "react";

const LEGACY_APP_SNIPPET = `// pages/_app.js (2022)
import App from 'next/app'
import { Grommet, grommet as grommetTheme } from 'grommet'

export default class MyApp extends App {
  render() {
    const { Component, pageProps } = this.props
    return (
      <Grommet theme={grommetTheme}>
        <Component {...pageProps} />
      </Grommet>
    )
  }
}`;

const LEGACY_DOCUMENT_SNIPPET = `// pages/_document.js (2022)
import Document from 'next/document'
import { ServerStyleSheet } from 'styled-components'

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet()
    const originalRenderPage = ctx.renderPage
    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        })
      const initialProps = await Document.getInitialProps(ctx)
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      }
    } finally {
      sheet.seal()
    }
  }
}`;

const MODERN_SNIPPET = `// app/layout.tsx (2026)
<StyledComponentsRegistry>
  <ThemeProvider>
    <GrommetProvider>{children}</GrommetProvider>
  </ThemeProvider>
</StyledComponentsRegistry>`;

const EXPLORE_CARDS = [
  {
    href: "/componentes",
    title: "Galería de componentes",
    description:
      "Layout responsive, formularios validados, overlays accesibles, navegación y flujos con componentes reales de Grommet.",
    icon: Apps,
    action: "Ver componentes",
  },
  {
    href: "/playground",
    title: "Playground de tema",
    description:
      "Cambia modo claro/oscuro, paleta, densidad, radio y movimiento; guarda tus preferencias y copia el snippet de tema.",
    icon: Brush,
    action: "Abrir playground",
  },
  {
    href: "/datos",
    title: "Explorador de datos",
    description:
      "DataTable con búsqueda, filtros, orden y paginación, acompañado de DataChart, Chart y WorldMap interactivos.",
    icon: Database,
    action: "Explorar datos",
  },
] as const;

function HeroPreview() {
  const { settings, resolvedMode } = useTheme();
  const accent = getAccent(settings.accent);
  const density = getDensity(settings.density);
  const radius = getRadius(settings.radius);
  const [checked, setChecked] = useState(true);

  return (
    <Box
      className="full-width"
      background="background-front"
      border={{ color: "border", side: "all", size: "xsmall" }}
      round="large"
      pad="medium"
      gap="medium"
      elevation="small"
      data-testid="hero-preview"
    >
      <Box direction="row" align="center" justify="between" gap="small" wrap>
        <Box direction="row" align="center" gap="xsmall">
          <SettingsOption color="brand" aria-hidden="true" />
          <Text weight="bold">Vista previa del tema</Text>
        </Box>
        <Tag value={THEME_MODE_LABELS[settings.mode]} />
      </Box>

      <Box gap="xsmall">
        <Heading level={3} margin="none">
          {resolvedMode === "dark" ? "Modo oscuro activo" : "Modo claro activo"}
        </Heading>
        <Paragraph margin="none" size="small">
          {accent.description}
        </Paragraph>
      </Box>

      <Box direction="row" gap="small" wrap align="center">
        <Button primary label="Acción principal" size="small" />
        <Button label="Secundaria" size="small" />
        <Anchor as={Link} href="/playground" size="small" label="Personalizar" />
      </Box>

      <Box gap="xsmall">
        <Box direction="row" justify="between">
          <Text size="small">Progreso del laboratorio</Text>
          <Text size="small" weight="bold">
            72%
          </Text>
        </Box>
        <Meter
          values={[{ value: 72, label: "Progreso del laboratorio" }]}
          a11yTitle="Progreso del laboratorio: 72%"
          thickness="small"
        />
      </Box>

      <Box direction="row" justify="between" align="center" gap="small" wrap>
        <CheckBox
          label="Opción de ejemplo"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        <Text size="xsmall" color="text">
          {accent.label} · {density.label} · radio {radius.label.toLowerCase()}
        </Text>
      </Box>
    </Box>
  );
}

export function HomePage({ streaming }: { streaming: ReactNode }) {
  const { settings } = useTheme();
  const accentName = useMemo(() => getAccent(settings.accent).label, [settings.accent]);

  return (
    <div className="page-container">
      <section aria-labelledby="hero-title">
        <Box className="hero-panel hero-panel--grid" gap="large">
          <div className="two-column two-column--even">
            <Box gap="medium" justify="center">
              <Text className="eyebrow" color="brand">
                Grommet Lab · Next.js 16
              </Text>
              <Heading id="hero-title" level={1} margin="none" size="large">
                Grommet is awesome!
              </Heading>
              <Paragraph size="large" margin="none" fill>
                El ejemplo clásico de Grommet renace con Next.js 16 App Router, React 19, TypeScript
                estricto y SSR de styled-components. Explora componentes, personaliza el tema y
                trabaja con datos reales en el navegador.
              </Paragraph>
              <Box direction="row" gap="small" wrap align="center">
                <Button as={Link} href="/componentes" primary label="Explorar componentes" />
                <Button as={Link} href="/playground" label="Abrir playground" />
                <Anchor as={Link} href="/datos" label="Ver datos" />
              </Box>
              <Box direction="row" gap="xsmall" wrap>
                <Tag value="Next.js 16.5.3" />
                <Tag value="React 19.3.1" />
                <Tag value="Grommet 2.60.0" />
                <Tag value="TypeScript 7.1.2" />
              </Box>
            </Box>
            <HeroPreview />
          </div>
        </Box>
      </section>

      <section className="section" aria-labelledby="explore-title">
        <Box className="page-header" gap="small" margin={{ bottom: "medium" }}>
          <Text className="eyebrow" color="brand">
            Tres formas de explorar
          </Text>
          <Heading id="explore-title" level={2} margin="none">
            Un laboratorio, tres recorridos
          </Heading>
          <Paragraph margin="none" fill>
            Cada ruta muestra una parte distinta de Grommet y comparte el mismo tema global
            gestionado desde el provider.
          </Paragraph>
        </Box>
        <div className="auto-grid auto-grid--wide">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.href} background="background-front" elevation="small">
                <CardHeader pad={{ horizontal: "medium", top: "medium" }}>
                  <Box direction="row" align="center" gap="small">
                    <Box
                      pad="small"
                      background="background-contrast"
                      round="medium"
                      align="center"
                      justify="center"
                    >
                      <Icon color="brand" aria-hidden="true" />
                    </Box>
                    <Heading level={3} margin="none" size="small">
                      {card.title}
                    </Heading>
                  </Box>
                </CardHeader>
                <CardBody pad={{ horizontal: "medium", vertical: "small" }}>
                  <Paragraph margin="none">{card.description}</Paragraph>
                </CardBody>
                <CardFooter pad={{ horizontal: "medium", bottom: "medium" }}>
                  <Anchor
                    as={Link}
                    href={card.href}
                    label={card.action}
                    icon={<FormNext aria-hidden="true" />}
                  />
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="streaming-title">
        <Box className="page-header" gap="small" margin={{ bottom: "medium" }}>
          <Text className="eyebrow" color="brand">
            SSR + Suspense
          </Text>
          <Heading id="streaming-title" level={2} margin="none">
            Estilos que viajan en cada chunk
          </Heading>
          <Paragraph margin="none" fill>
            La tarjeta siguiente se renderiza en servidor dentro de un límite <code>Suspense</code>.
            El registro de styled-components inyecta sus reglas en el HTML de cada flush, también
            cuando el contenido llega después del shell inicial.
          </Paragraph>
        </Box>
        {streaming}
      </section>

      <section className="section" aria-labelledby="migration-title">
        <Box className="page-header" gap="small" margin={{ bottom: "medium" }}>
          <Text className="eyebrow" color="brand">
            Del ejemplo de 2022 a App Router
          </Text>
          <Heading id="migration-title" level={2} margin="none">
            Misma esencia, otra arquitectura
          </Heading>
          <Paragraph margin="none" fill>
            El ejemplo original solo necesitaba <code>pages/_app.js</code> y{" "}
            <code>pages/_document.js</code>. En App Router el provider vive en un layout servidor y
            el registro de estilos se convierte en una isla cliente con{" "}
            <code>useServerInsertedHTML</code>.
          </Paragraph>
        </Box>
        <div className="two-column two-column--even">
          <Box
            background="background-front"
            border={{ color: "border", side: "all", size: "xsmall" }}
            round="medium"
            overflow="hidden"
          >
            <Box
              direction="row"
              align="center"
              gap="xsmall"
              pad={{ horizontal: "medium", vertical: "small" }}
              background="background-contrast"
            >
              <Code size="small" aria-hidden="true" />
              <Text weight="bold" size="small">
                Pages Router + styled-components 5 (2022)
              </Text>
            </Box>
            <pre className="code-block">{LEGACY_APP_SNIPPET}</pre>
            <pre className="code-block">{LEGACY_DOCUMENT_SNIPPET}</pre>
          </Box>
          <Box
            background="background-front"
            border={{ color: "border", side: "all", size: "xsmall" }}
            round="medium"
            overflow="hidden"
          >
            <Box
              direction="row"
              align="center"
              gap="xsmall"
              pad={{ horizontal: "medium", vertical: "small" }}
              background="background-contrast"
            >
              <Code size="small" aria-hidden="true" />
              <Text weight="bold" size="small">
                App Router + styled-components 6 (2026)
              </Text>
            </Box>
            <pre className="code-block">{MODERN_SNIPPET}</pre>
            <Box pad="medium" gap="small">
              <Text size="small">
                <strong>1.</strong> El layout sigue siendo Server Component y define metadata.
              </Text>
              <Text size="small">
                <strong>2.</strong> <code>StyledComponentsRegistry</code> recoge las reglas con{" "}
                <code>ServerStyleSheet</code> y las inyecta con <code>useServerInsertedHTML</code>.
              </Text>
              <Text size="small">
                <strong>3.</strong> <code>ThemeProvider</code> y <code>Grommet</code> son Client
                Components: gestionan preferencias, persistencia y el tema de toda la aplicación.
              </Text>
              <Text size="small">
                <strong>4.</strong> Ya no hace falta <code>.babelrc</code> ni{" "}
                <code>babel-plugin-styled-components</code>; Next.js compila con Turbopack y SWC.
              </Text>
            </Box>
          </Box>
        </div>
        <Box
          direction="row"
          align="center"
          gap="small"
          wrap
          margin={{ top: "medium" }}
          pad="medium"
          background="background-contrast"
          round="medium"
        >
          <Text size="small">
            Tema activo en este momento: <strong>{accentName}</strong>. El texto original invitaba a
            visitar{" "}
            <Anchor
              href="https://v2.grommet.io/"
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              label="v2.grommet.io"
            />{" "}
            para descubrir más.
          </Text>
          <Analytics color="brand" aria-hidden="true" />
        </Box>
      </section>
    </div>
  );
}
