"use client";

import { useContext } from "react";
import {
  Anchor,
  Avatar,
  Box,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Grid,
  Heading,
  NameValueList,
  NameValuePair,
  Paragraph,
  ResponsiveContext,
  Stack,
  Tag,
  Text,
} from "grommet";
import { Location, User } from "grommet-icons";
import { DemoCard } from "@/components/showcase/demo-card";

export function LayoutShowcase() {
  const size = useContext(ResponsiveContext) ?? "medium";

  return (
    <Box as="section" id="layout" gap="medium" aria-labelledby="layout-title">
      <Box gap="xsmall">
        <Text className="eyebrow" color="brand">
          Layout y tipografía
        </Text>
        <Heading id="layout-title" level={2} margin="none">
          Box, Grid, Stack y ResponsiveContext
        </Heading>
        <Paragraph margin="none" fill>
          Los primitivos de layout de Grommet distribuyen el espacio con unidades de tema
          consistentes. Cambia la densidad en el playground y observa cómo se adapta toda la
          jerarquía.
        </Paragraph>
      </Box>

      <div className="auto-grid auto-grid--wide">
        <DemoCard
          id="box-grid"
          title="Box, Grid y Stack"
          description="Grid con columnas autoajustables, cajas anidadas y Stack para superponer contenido."
        >
          <Grid columns={{ count: "fit", size: "small" }} gap="small">
            {["Norte", "Sur", "Este", "Oeste"].map((label) => (
              <Box
                key={label}
                background="background-contrast"
                border={{ color: "border", side: "all", size: "xsmall" }}
                round="small"
                pad="small"
                align="center"
              >
                <Text size="small" weight="bold">
                  {label}
                </Text>
              </Box>
            ))}
          </Grid>
          <Stack anchor="bottom-right" fill={false}>
            <Box
              width="220px"
              height="96px"
              background="background-contrast"
              border={{ color: "border", side: "all", size: "xsmall" }}
              round="medium"
            />
            <Tag value="Stack" background="brand" />
          </Stack>
        </DemoCard>

        <DemoCard
          id="typography"
          title="Jerarquía tipográfica"
          description="Heading, Paragraph, Text y Anchor comparten la escala del tema activo."
        >
          <Box gap="xsmall">
            <Heading level={3} margin="none">
              Título de sección
            </Heading>
            <Heading level={4} margin="none">
              Subtítulo de apoyo
            </Heading>
            <Paragraph margin="none">
              Un párrafo de ejemplo con <strong>negrita</strong>,{" "}
              <Anchor href="https://v2.grommet.io/" target="_blank" rel="noopener noreferrer">
                un enlace accesible
              </Anchor>{" "}
              y texto en distintos tamaños.
            </Paragraph>
            <Text size="small" color="text">
              Texto secundario en tamaño small.
            </Text>
            <Text size="small" weight="bold" color="brand">
              Texto destacado en color de marca.
            </Text>
          </Box>
        </DemoCard>

        <DemoCard
          id="card-avatar"
          title="Card, Avatar, Tag y NameValueList"
          description="Composición de tarjetas con metadatos y etiquetas semánticas."
        >
          <Card background="background-contrast" elevation="none">
            <CardHeader pad="small" direction="row" align="center" gap="small">
              <Avatar background="background-contrast">
                <User color="brand" size="small" aria-hidden="true" />
              </Avatar>
              <Box>
                <Text weight="bold">Equipo Grommet</Text>
                <Text size="xsmall">Laboratorio de componentes</Text>
              </Box>
            </CardHeader>
            <CardBody pad={{ horizontal: "small", bottom: "small" }}>
              <NameValueList
                layout="grid"
                nameProps={{ width: "xsmall" }}
                valueProps={{ width: "medium" }}
              >
                <NameValuePair name="Estado">
                  <Tag value="Activo" background="brand" size="small" />
                </NameValuePair>
                <NameValuePair name="Ubicación">
                  <Box direction="row" align="center" gap="xxsmall">
                    <Location size="small" aria-hidden="true" />
                    <Text size="small">Remoto</Text>
                  </Box>
                </NameValuePair>
              </NameValueList>
            </CardBody>
            <CardFooter pad={{ horizontal: "small", bottom: "small" }}>
              <Box direction="row" gap="xsmall" wrap>
                <Tag value="React 19" size="small" />
                <Tag value="App Router" size="small" />
              </Box>
            </CardFooter>
          </Card>
        </DemoCard>

        <DemoCard
          id="responsive"
          title="ResponsiveContext"
          description="Grommet detecta el breakpoint activo y lo expone a los componentes."
        >
          <Box direction="row" align="center" gap="small" wrap>
            <Text>
              Breakpoint actual: <strong>{size}</strong>
            </Text>
            <Tag value={size} />
          </Box>
          <Paragraph margin="none" size="small">
            Redimensiona la ventana o usa las herramientas de desarrollo para ver cómo cambia entre{" "}
            <code>small</code>, <code>medium</code> y <code>large</code>.
          </Paragraph>
          <Text size="xsmall">
            El primer render del servidor usa el breakpoint seguro de Grommet y se actualiza después
            de la hidratación.
          </Text>
        </DemoCard>
      </div>
    </Box>
  );
}
