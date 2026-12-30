"use client";

import { useMemo } from "react";
import { Box, Heading, Paragraph, Text } from "grommet";
import { CodePanel } from "@/components/playground/code-panel";
import { PlaygroundControls } from "@/components/playground/playground-controls";
import { PlaygroundPreview } from "@/components/playground/playground-preview";
import { buildThemeSnippet } from "@/lib/theme";
import { useTheme } from "@/lib/theme-context";

export function ThemePlayground() {
  const { settings, resolvedMode } = useTheme();
  const snippet = useMemo(
    () => buildThemeSnippet(settings, resolvedMode),
    [settings, resolvedMode],
  );

  return (
    <div className="page-container">
      <Box className="page-header" gap="small">
        <Text className="eyebrow" color="brand">
          Playground
        </Text>
        <Heading level={1} margin="none">
          Diseña el tema de Grommet en vivo
        </Heading>
        <Paragraph size="large" margin="none" fill>
          Ajusta modo de color, paleta, densidad, radio y movimiento. Las preferencias se persisten
          en <code>localStorage</code> y el tema se aplica a todas las rutas del laboratorio.
        </Paragraph>
      </Box>

      <Box
        background="background-front"
        border={{ color: "border", side: "all", size: "xsmall" }}
        round="large"
        pad="medium"
        elevation="small"
      >
        <div className="two-column">
          <PlaygroundControls />
          <PlaygroundPreview />
        </div>
      </Box>

      <Box className="section" gap="medium">
        <Box gap="xsmall">
          <Heading level={2} margin="none">
            Tema listo para llevar
          </Heading>
          <Paragraph margin="none" fill>
            El snippet refleja la configuración activa: paleta con variantes claro/oscuro, escala de
            densidad generada con <code>generate()</code>, radios y preferencias de movimiento.
          </Paragraph>
        </Box>
        <CodePanel code={snippet} />
      </Box>
    </div>
  );
}
