"use client";

import { useMemo, type ReactNode } from "react";
import { Grommet } from "grommet";
import { grommetMessages } from "@/lib/grommet-messages";
import { buildTheme } from "@/lib/theme";
import { useTheme } from "@/lib/theme-context";

export function GrommetProvider({ children }: { children: ReactNode }) {
  const { settings, resolvedMode } = useTheme();
  const theme = useMemo(() => buildTheme(settings), [settings]);

  return (
    <Grommet
      theme={theme}
      themeMode={resolvedMode}
      messages={grommetMessages}
      background="background"
      data-theme={resolvedMode}
      data-density={settings.density}
      data-radius={settings.radius}
      data-accent={settings.accent}
      data-motion={settings.reduceMotion ? "off" : "on"}
    >
      {children}
    </Grommet>
  );
}
