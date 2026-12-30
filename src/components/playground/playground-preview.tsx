"use client";

import { useState } from "react";
import {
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
  Select,
  Tag,
  Text,
  TextInput,
} from "grommet";
import { useTheme } from "@/lib/theme-context";
import { THEME_MODE_LABELS, getAccent, getDensity, getRadius } from "@/lib/theme-settings";

export function PlaygroundPreview() {
  const { settings, resolvedMode } = useTheme();
  const [checked, setChecked] = useState(true);
  const [priority, setPriority] = useState("Normal");
  const accent = getAccent(settings.accent);
  const density = getDensity(settings.density);
  const radius = getRadius(settings.radius);

  return (
    <Box gap="medium" data-testid="playground-preview">
      <Box gap="xsmall">
        <Heading level={2} margin="none" size="small">
          Vista previa
        </Heading>
        <Text size="small">
          Tarjeta de ejemplo con el tema resuelto en modo <strong>{resolvedMode}</strong> (
          {THEME_MODE_LABELS[settings.mode]}).
        </Text>
      </Box>

      <Card background="background-front" elevation="small">
        <CardHeader pad="medium" direction="row" justify="between" align="center" gap="small" wrap>
          <Box direction="row" align="center" gap="small">
            <Box
              className="accent-swatch"
              style={{ background: resolvedMode === "dark" ? accent.dark : accent.light }}
              aria-hidden="true"
            />
            <Box>
              <Heading level={3} margin="none" size="small">
                Panel de lanzamiento
              </Heading>
              <Text size="xsmall">
                {accent.label} · {density.label} · radio {radius.label.toLowerCase()}
              </Text>
            </Box>
          </Box>
          <Tag value={THEME_MODE_LABELS[settings.mode]} />
        </CardHeader>
        <CardBody pad="medium" gap="medium">
          <Paragraph margin="none" size="small">
            Así se ven los componentes de Grommet con la paleta, densidad y radio seleccionados.
            Prueba a cambiar el modo de color para ver el contraste en tiempo real.
          </Paragraph>

          <Box gap="small">
            <Text size="small" weight="bold">
              Campos de formulario
            </Text>
            <TextInput
              a11yTitle="Nombre del proyecto"
              placeholder="Nombre del proyecto"
              defaultValue="Grommet Lab"
            />
            <Select
              a11yTitle="Prioridad"
              options={["Baja", "Normal", "Alta"]}
              value={priority}
              onChange={({ option }) => setPriority(String(option))}
            />
            <CheckBox
              label="Incluir resumen accesible"
              checked={checked}
              onChange={(event) => setChecked(event.target.checked)}
            />
          </Box>

          <Box gap="xsmall">
            <Box direction="row" justify="between">
              <Text size="small">Progreso del lanzamiento</Text>
              <Text size="small" weight="bold">
                {checked ? "72%" : "58%"}
              </Text>
            </Box>
            <Meter
              values={[
                {
                  value: checked ? 72 : 58,
                  label: "Progreso del lanzamiento",
                },
              ]}
              a11yTitle={`Progreso del lanzamiento: ${checked ? 72 : 58}%`}
              thickness="medium"
            />
          </Box>

          <Box direction="row" gap="xsmall" wrap>
            <Tag value="DataTable" size="small" />
            <Tag value="Layer" size="small" />
            <Tag value="Form" size="small" />
            <Tag value="WorldMap" size="small" />
          </Box>
        </CardBody>
        <CardFooter pad="medium" gap="small" wrap>
          <Button primary label="Acción principal" />
          <Button label="Secundaria" />
          <Button disabled label="Deshabilitada" />
        </CardFooter>
      </Card>

      <Box direction="row" gap="small" wrap align="center">
        <Box
          className="accent-swatch"
          style={{ background: resolvedMode === "dark" ? accent.dark : accent.light }}
          aria-hidden="true"
        />
        <Text size="xsmall">
          Acento claro: <code>{accent.light}</code> · Acento oscuro: <code>{accent.dark}</code>
        </Text>
      </Box>
    </Box>
  );
}
