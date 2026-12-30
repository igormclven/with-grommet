import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GrommetProvider } from "@/components/providers/grommet-provider";
import { StyledComponentsRegistry } from "@/components/providers/styled-components-registry";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Grommet Lab · Next.js 16 + Grommet 2.60",
    template: "%s · Grommet Lab",
  },
  description:
    "Laboratorio autocontenido de Grommet con Next.js 16 App Router, React 19, TypeScript, SSR de styled-components, galería de componentes y temas personalizables.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-theme-mode="light">
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <GrommetProvider>
              <SiteShell>{children}</SiteShell>
            </GrommetProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
