"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  DEFAULT_THEME_SETTINGS,
  STORAGE_KEY,
  parseStoredSettings,
  resolveThemeMode,
  serializeThemeSettings,
  type ThemeSettings,
} from "@/lib/theme-settings";
import { ThemeContext, type StorageStatus } from "@/lib/theme-context";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [systemDark, setSystemDark] = useState(false);
  const [storageStatus, setStorageStatus] = useState<StorageStatus>("restoring");

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      let stored: string | null;
      try {
        stored = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        setStorageStatus("unavailable");
        return;
      }

      const restored = parseStoredSettings(stored);
      if (restored) setSettings(restored);
      setStorageStatus("saved");
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;

    let active = true;
    queueMicrotask(() => {
      if (active) setSystemDark(media.matches);
    });

    const handleChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener?.("change", handleChange);

    return () => {
      active = false;
      media.removeEventListener?.("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (storageStatus !== "saved") return;

    let active = true;
    queueMicrotask(() => {
      if (!active) return;

      try {
        window.localStorage.setItem(STORAGE_KEY, serializeThemeSettings(settings));
      } catch {
        setStorageStatus("unavailable");
      }
    });

    return () => {
      active = false;
    };
  }, [settings, storageStatus]);

  const resolvedMode = resolveThemeMode(settings.mode, systemDark);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.themeMode = resolvedMode;
    root.dataset.motion = settings.reduceMotion ? "off" : "on";
    root.style.colorScheme = resolvedMode;
  }, [resolvedMode, settings.reduceMotion]);

  const updateSettings = useCallback((patch: Partial<ThemeSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_THEME_SETTINGS);
  }, []);

  const value = useMemo(
    () => ({
      settings,
      resolvedMode,
      systemDark,
      storageStatus,
      updateSettings,
      resetSettings,
    }),
    [settings, resolvedMode, systemDark, storageStatus, updateSettings, resetSettings],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
