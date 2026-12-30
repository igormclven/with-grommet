"use client";

import Link from "next/link";
import { Anchor, Box, Text } from "grommet";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Text size="small" color="text">
          Grommet Lab · ejemplo modernizado de <strong>with-grommet</strong> con Next.js 16, React
          19 y Grommet 2.60.
        </Text>
        <Box className="footer-links">
          <Anchor as={Link} href="/componentes" size="small">
            Componentes
          </Anchor>
          <Anchor as={Link} href="/playground" size="small">
            Playground
          </Anchor>
          <Anchor as={Link} href="/datos" size="small">
            Datos
          </Anchor>
          <Anchor
            href="https://v2.grommet.io/"
            target="_blank"
            rel="noopener noreferrer"
            size="small"
          >
            Grommet
          </Anchor>
          <Anchor
            href="https://github.com/igormclven/with-grommet"
            target="_blank"
            rel="noopener noreferrer"
            size="small"
          >
            GitHub
          </Anchor>
        </Box>
      </div>
    </footer>
  );
}
