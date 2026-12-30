"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Anchor, Box, Button } from "grommet";
import { Github } from "grommet-icons";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/componentes", label: "Componentes" },
  { href: "/playground", label: "Playground" },
  { href: "/datos", label: "Datos" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Anchor as={Link} href="/" className="brand" color="text-strong">
          <Box
            className="brand-mark"
            background="brand"
            aria-hidden="true"
            align="center"
            justify="center"
          >
            G
          </Box>
          <span className="brand-label">Grommet Lab</span>
        </Anchor>

        <nav className="site-nav" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Anchor
                key={item.href}
                as={Link}
                href={item.href}
                className="site-nav-link"
                color={active ? "text-strong" : "text"}
                weight={active ? "bold" : "normal"}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Anchor>
            );
          })}
        </nav>

        <Box className="header-actions" direction="row" align="center" gap="xsmall">
          <Button
            a11yTitle="Repositorio en GitHub"
            icon={<Github aria-hidden="true" />}
            href="https://github.com/igormclven/with-grommet"
            target="_blank"
            rel="noopener noreferrer"
            plain
            margin="xsmall"
          />
        </Box>
      </div>
    </header>
  );
}
