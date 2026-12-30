"use client";

import { Box, Heading, Meter, Paragraph, Tag, Text } from "grommet";
import { StatusGood } from "grommet-icons";

export function StreamingPanel() {
  return (
    <Box
      background="background-front"
      border={{ color: "border", side: "all", size: "xsmall" }}
      round="large"
      pad="medium"
      gap="medium"
      elevation="small"
      data-testid="streaming-panel"
    >
      <Box direction="row" align="center" justify="between" gap="small" wrap>
        <Box direction="row" align="center" gap="small">
          <StatusGood color="status-ok" aria-hidden="true" />
          <Heading level={3} margin="none" size="small">
            Chunk transmitido y estilizado correctamente
          </Heading>
        </Box>
        <Tag value="SSR + Suspense" />
      </Box>
      <Paragraph margin="none" fill>
        Este bloque se resolvió después del primer flush del servidor. Sus estilos de Grommet
        llegaron con el chunk diferido, sin depender de JavaScript en el cliente para pintar la
        primera vista.
      </Paragraph>
      <Box gap="xsmall">
        <Box direction="row" justify="between">
          <Text size="small">Cobertura de la integración</Text>
          <Text size="small" weight="bold">
            4/4 rutas
          </Text>
        </Box>
        <Meter
          values={[{ value: 100, label: "Integración verificada" }]}
          a11yTitle="Integración verificada: 100%"
          thickness="medium"
        />
      </Box>
      <Box direction="row" gap="small" wrap>
        <Tag value="ServerStyleSheet" />
        <Tag value="useServerInsertedHTML" />
        <Tag value="Turbopack" />
        <Tag value="React 19" />
      </Box>
    </Box>
  );
}
