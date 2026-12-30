"use client";

import Link from "next/link";
import { Anchor, Box, Button, Heading, Paragraph, Text } from "grommet";
import { FeedbackShowcase } from "@/components/showcase/feedback-showcase";
import { FormShowcase } from "@/components/showcase/form-showcase";
import { LayoutShowcase } from "@/components/showcase/layout-showcase";
import { NavigationShowcase } from "@/components/showcase/navigation-showcase";

const SECTION_LINKS = [
  { href: "#layout", label: "Layout y tipografía" },
  { href: "#formularios", label: "Formularios" },
  { href: "#feedback", label: "Feedback y overlays" },
  { href: "#navegacion", label: "Navegación y flujos" },
] as const;

export function ComponentGallery() {
  return (
    <div className="page-container">
      <Box className="page-header" gap="small">
        <Text className="eyebrow" color="brand">
          Galería interactiva
        </Text>
        <Heading level={1} margin="none">
          Componentes de Grommet 2.60
        </Heading>
        <Paragraph size="large" margin="none" fill>
          Una selección representativa de los componentes de Grommet con interacción real, etiquetas
          en español y el tema global del laboratorio. Puedes cambiar el tema desde el playground y
          volver a esta página para verlo aplicado.
        </Paragraph>
        <Box direction="row" gap="small" wrap>
          {SECTION_LINKS.map((link) => (
            <Anchor key={link.href} href={link.href} label={link.label} size="small" />
          ))}
        </Box>
        <Box direction="row" gap="small" wrap margin={{ top: "xsmall" }}>
          <Button as={Link} href="/playground" primary label="Personalizar tema" />
          <Button as={Link} href="/datos" label="Ir al explorador de datos" />
        </Box>
      </Box>

      <Box gap="xlarge">
        <LayoutShowcase />
        <FormShowcase />
        <FeedbackShowcase />
        <NavigationShowcase />
      </Box>
    </div>
  );
}
