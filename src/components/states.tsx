"use client";

import Link from "next/link";
import { Anchor, Box, Button, Heading, Paragraph, Skeleton, Text } from "grommet";

export function RouteLoading() {
  return (
    <output className="page-container" aria-live="polite" aria-busy="true">
      <span className="visually-hidden">Cargando página…</span>
      <Box className="page-header" gap="small">
        <Skeleton height="18px" width="120px" />
        <Skeleton height="48px" width="min(100%, 420px)" />
        <Skeleton height="24px" width="min(100%, 620px)" />
      </Box>
      <div className="auto-grid">
        <Skeleton height="180px" round="medium" />
        <Skeleton height="180px" round="medium" />
        <Skeleton height="180px" round="medium" />
      </div>
    </output>
  );
}

export function RouteError({ reset, digest }: { reset: () => void; digest?: string }) {
  return (
    <div className="page-container">
      <Box
        align="center"
        justify="center"
        gap="medium"
        pad={{ vertical: "xlarge", horizontal: "medium" }}
        margin={{ vertical: "large" }}
      >
        <Text size="small" weight="bold" color="status-critical">
          Algo no ha ido bien
        </Text>
        <Heading level={1} margin="none" textAlign="center">
          No se pudo cargar esta sección
        </Heading>
        <Paragraph textAlign="center" margin="none" fill>
          Ha ocurrido un error inesperado al renderizar la página. Puedes reintentar o volver al
          inicio.
        </Paragraph>
        {digest ? (
          <Text size="xsmall" className="code-text">
            Referencia: {digest}
          </Text>
        ) : null}
        <Box direction="row" gap="small" wrap align="center" justify="center">
          <Button primary label="Reintentar" onClick={reset} />
          <Button as={Link} href="/" label="Volver al inicio" />
        </Box>
      </Box>
    </div>
  );
}

export function NotFoundView() {
  return (
    <div className="page-container">
      <Box
        align="center"
        justify="center"
        gap="medium"
        pad={{ vertical: "xlarge", horizontal: "medium" }}
        margin={{ vertical: "large" }}
      >
        <Text size="small" weight="bold" color="brand">
          404
        </Text>
        <Heading level={1} margin="none" textAlign="center">
          Esta página no existe
        </Heading>
        <Paragraph textAlign="center" margin="none" fill>
          La ruta que buscas no forma parte de Grommet Lab. Vuelve al inicio o explora la galería de
          componentes.
        </Paragraph>
        <Box direction="row" gap="small" wrap align="center" justify="center">
          <Button as={Link} href="/" primary label="Volver al inicio" />
          <Anchor as={Link} href="/componentes" label="Ver componentes" />
        </Box>
      </Box>
    </div>
  );
}
