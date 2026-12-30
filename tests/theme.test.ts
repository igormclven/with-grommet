import { describe, expect, it } from "vitest";
import { buildTheme, buildThemeSnippet } from "@/lib/theme";
import {
  ACCENTS,
  DEFAULT_THEME_SETTINGS,
  DENSITIES,
  RADII,
  STORAGE_KEY,
  getAccent,
  getDensity,
  getRadius,
  isThemeSettings,
  parseStoredSettings,
  parseThemeSettings,
  resolveThemeMode,
  serializeThemeSettings,
  type ThemeSettings,
} from "@/lib/theme-settings";

interface ThemeProbe {
  global: {
    colors: { brand: unknown; background: unknown };
    control: { border: { radius: string } };
    font: { family: string };
    edgeSize: { medium: string };
    animation: { duration: string; jiggle?: { duration: string } };
  };
  button: {
    border: { radius: string };
    primary: { color: string };
  };
  layer: { border: { radius: string } };
  text: { medium: { size: string } };
  card: { container: { round: string } };
  checkBox: { check: { radius: string } };
}

function probe(theme: ReturnType<typeof buildTheme>): ThemeProbe {
  return theme as unknown as ThemeProbe;
}

function relativeLuminance(hex: string): number {
  const channels = hex
    .replace("#", "")
    .match(/.{2}/g)!
    .map((value) => Number.parseInt(value, 16) / 255)
    .map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(first: string, second: string): number {
  const firstLuminance = relativeLuminance(first);
  const secondLuminance = relativeLuminance(second);
  return (
    (Math.max(firstLuminance, secondLuminance) + 0.05) /
    (Math.min(firstLuminance, secondLuminance) + 0.05)
  );
}

describe("theme settings", () => {
  it("expone valores por defecto y utilidades de búsqueda con fallback", () => {
    expect(STORAGE_KEY).toBe("with-grommet:lab-settings");
    expect(DEFAULT_THEME_SETTINGS).toEqual({
      mode: "system",
      accent: "violeta",
      density: "comoda",
      radius: "medio",
      reduceMotion: false,
    });
    expect(ACCENTS).toHaveLength(4);
    expect(DENSITIES.map((density) => density.baseSpacing)).toEqual([20, 24, 28]);
    expect(RADII.map((radius) => radius.value)).toEqual(["0px", "6px", "12px", "22px"]);
    expect(getAccent("oceano").label).toBe("Océano");
    expect(getDensity("compacta").baseSpacing).toBe(20);
    expect(getRadius("grande").value).toBe("22px");
  });

  it("todas las paletas tienen contraste AA con blanco y negro", () => {
    for (const accent of ACCENTS) {
      expect(contrast(accent.light, "#ffffff")).toBeGreaterThanOrEqual(4.5);
      expect(contrast(accent.dark, "#000000")).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("parsea ajustes válidos, parciales e inválidos", () => {
    expect(parseThemeSettings(null)).toBeNull();
    expect(parseThemeSettings([])).toBeNull();
    expect(parseThemeSettings({})).toBeNull();
    expect(parseThemeSettings({ mode: "neon", accent: "rosa", density: 10 })).toBeNull();

    expect(parseThemeSettings({ mode: "dark", accent: "coral" })).toEqual({
      ...DEFAULT_THEME_SETTINGS,
      mode: "dark",
      accent: "coral",
    });

    expect(
      parseThemeSettings({
        mode: "light",
        accent: "bosque",
        density: "amplia",
        radius: "grande",
        reduceMotion: true,
      }),
    ).toEqual({
      mode: "light",
      accent: "bosque",
      density: "amplia",
      radius: "grande",
      reduceMotion: true,
    });

    expect(parseThemeSettings({ mode: "dark", reduceMotion: "yes" })).toEqual({
      ...DEFAULT_THEME_SETTINGS,
      mode: "dark",
    });
  });

  it("lee JSON corrupto sin lanzar errores y serializa en round-trip", () => {
    expect(parseStoredSettings(null)).toBeNull();
    expect(parseStoredSettings("{no-json")).toBeNull();
    expect(parseStoredSettings(JSON.stringify({ mode: "dark" }))).toEqual({
      ...DEFAULT_THEME_SETTINGS,
      mode: "dark",
    });

    const custom: ThemeSettings = {
      mode: "dark",
      accent: "oceano",
      density: "compacta",
      radius: "pequeno",
      reduceMotion: true,
    };
    expect(parseStoredSettings(serializeThemeSettings(custom))).toEqual(custom);
    expect(isThemeSettings(custom)).toBe(true);
    expect(isThemeSettings({ ...custom, mode: "auto" })).toBe(false);
  });

  it("resuelve el modo sistema a claro u oscuro", () => {
    expect(resolveThemeMode("light", true)).toBe("light");
    expect(resolveThemeMode("dark", false)).toBe("dark");
    expect(resolveThemeMode("system", false)).toBe("light");
    expect(resolveThemeMode("system", true)).toBe("dark");
  });
});

describe("buildTheme", () => {
  it("aplica paleta, radio, densidad y tipografía del sistema", () => {
    const theme = probe(
      buildTheme({
        mode: "light",
        accent: "oceano",
        density: "compacta",
        radius: "grande",
        reduceMotion: false,
      }),
    );

    expect(theme.global.colors.brand).toEqual({
      light: "#006B82",
      dark: "#7ADCEB",
    });
    expect(theme.global.control.border.radius).toBe("22px");
    expect(theme.button.border.radius).toBe("22px");
    expect(theme.button.primary.color).toBe("brand");
    expect(theme.layer.border.radius).toBe("22px");
    expect(theme.text.medium.size).toBe("15px");
    expect(theme.global.edgeSize.medium).toBe("20px");
    expect(theme.global.font.family).toContain("-apple-system");
    expect(theme.global.colors.background).toEqual({
      light: "#ffffff",
      dark: "#000000",
    });
  });

  it("cambia la escala con la densidad y desactiva animación si se solicita", () => {
    const compact = probe(buildTheme({ ...DEFAULT_THEME_SETTINGS, density: "compacta" }));
    const comfy = probe(buildTheme({ ...DEFAULT_THEME_SETTINGS, density: "comoda" }));
    const wide = probe(buildTheme({ ...DEFAULT_THEME_SETTINGS, density: "amplia" }));

    expect(compact.text.medium.size).toBe("15px");
    expect(comfy.text.medium.size).toBe("18px");
    expect(wide.text.medium.size).toBe("21px");

    const reduced = probe(buildTheme({ ...DEFAULT_THEME_SETTINGS, reduceMotion: true }));
    expect(reduced.global.animation.duration).toBe("0s");
    expect(comfy.global.animation.duration).toBe("1s");
  });

  it("respeta el radio mínimo", () => {
    const theme = probe(buildTheme({ ...DEFAULT_THEME_SETTINGS, radius: "ninguno" }));
    expect(theme.button.border.radius).toBe("0px");
    expect(theme.card.container.round).toBe("0px");
    expect(theme.checkBox.check.radius).toBe("0px");
  });
});

describe("buildThemeSnippet", () => {
  it("incluye los tokens activos y el modo resuelto", () => {
    const snippet = buildThemeSnippet(
      {
        mode: "dark",
        accent: "coral",
        density: "amplia",
        radius: "pequeno",
        reduceMotion: true,
      },
      "dark",
    );

    expect(snippet).toContain("grommet as grommetTheme");
    expect(snippet).toContain("generate(28, 6)");
    expect(snippet).toContain('light: "#A33F2B"');
    expect(snippet).toContain('dark: "#FFB09E"');
    expect(snippet).toContain('radius: "6px"');
    expect(snippet).toContain('themeMode="dark"');
    expect(snippet).toContain("animation:");
  });

  it("omite la animación cuando el movimiento está activo", () => {
    const snippet = buildThemeSnippet(DEFAULT_THEME_SETTINGS, "light");
    expect(snippet).toContain("generate(24, 6)");
    expect(snippet).toContain('themeMode="light"');
    expect(snippet).not.toContain("animation:");
  });
});
