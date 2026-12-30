"use client";

import { createContext, useContext } from "react";
import type { ThemeSettings } from "@/lib/theme-settings";

export type StorageStatus = "restoring" | "saved" | "unavailable";

export interface ThemeContextValue {
  settings: ThemeSettings;
  resolvedMode: "light" | "dark";
  systemDark: boolean;
  storageStatus: StorageStatus;
  updateSettings: (patch: Partial<ThemeSettings>) => void;
  resetSettings: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme debe usarse dentro de <ThemeProvider>.");
  }
  return context;
}
