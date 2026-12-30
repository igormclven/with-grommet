import { generate, grommet as grommetTheme, type ThemeType } from "grommet";
import { deepMerge } from "grommet/utils";
import { getAccent, getDensity, getRadius, type ThemeSettings } from "@/lib/theme-settings";

export const SYSTEM_FONT_FAMILY = `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`;

export function buildTheme(settings: ThemeSettings): ThemeType {
  const accent = getAccent(settings.accent);
  const density = getDensity(settings.density);
  const radius = getRadius(settings.radius);
  const brand = { light: accent.light, dark: accent.dark };

  const scaledTheme = generate(density.baseSpacing, 6);
  const baseTheme = deepMerge(grommetTheme, scaledTheme);

  const overrides = {
    global: {
      font: {
        family: SYSTEM_FONT_FAMILY,
      },
      control: {
        border: {
          radius: radius.value,
        },
      },
      ...(settings.reduceMotion
        ? {
            animation: {
              duration: "0s",
              jiggle: { duration: "0s" },
            },
          }
        : {}),
    },
    anchor: {
      color: "brand",
    },
    button: {
      border: {
        radius: radius.value,
      },
      primary: {
        color: "brand",
      },
    },
    layer: {
      border: {
        radius: radius.value,
      },
    },
    drop: {
      border: {
        radius: radius.value,
      },
    },
    card: {
      container: {
        round: radius.value,
      },
    },
    dateInput: {
      container: {
        round: radius.value,
      },
    },
    checkBox: {
      check: {
        radius: radius.checkRadius,
      },
    },
    tag: {
      round: radius.value,
    },
    notification: {
      container: {
        round: radius.value,
      },
    },
    worldMap: {
      color: "border",
      hover: {
        color: "brand",
      },
      place: {
        base: "10px",
        active: "22px",
      },
    },
  };

  const theme = deepMerge(baseTheme, overrides) as ThemeType;
  // Grommet's deepMerge treats string targets as array-like values; assign the
  // light/dark color objects directly after the merge to avoid stray indexes.
  const mutableTheme = theme as unknown as {
    global: { colors: Record<string, unknown> };
  };
  mutableTheme.global.colors.brand = brand;
  mutableTheme.global.colors.focus = brand;

  return theme;
}

export function buildThemeSnippet(settings: ThemeSettings, resolvedMode: "light" | "dark"): string {
  const accent = getAccent(settings.accent);
  const density = getDensity(settings.density);
  const radius = getRadius(settings.radius);

  const lines = [
    'import { Grommet, generate, grommet as grommetTheme } from "grommet";',
    'import { deepMerge } from "grommet/utils";',
    "",
    "const theme = deepMerge(",
    `  deepMerge(grommetTheme, generate(${density.baseSpacing}, 6)),`,
    "  {",
    "    global: {",
    "      colors: {",
    `        brand: { light: "${accent.light}", dark: "${accent.dark}" },`,
    `        focus: { light: "${accent.light}", dark: "${accent.dark}" },`,
    "      },",
    `      control: { border: { radius: "${radius.value}" } },`,
    ...(settings.reduceMotion
      ? ['      animation: { duration: "0s", jiggle: { duration: "0s" } },']
      : []),
    "    },",
    '    anchor: { color: "brand" },',
    "    button: {",
    `      border: { radius: "${radius.value}" },`,
    '      primary: { color: "brand" },',
    "    },",
    `    layer: { border: { radius: "${radius.value}" } },`,
    `    drop: { border: { radius: "${radius.value}" } },`,
    `    card: { container: { round: "${radius.value}" } },`,
    "  },",
    ");",
    "",
    "export function App() {",
    "  return (",
    `    <Grommet theme={theme} themeMode="${resolvedMode}">`,
    "      {/* ... */}",
    "    </Grommet>",
    "  );",
    "}",
  ];

  return `${lines.join("\n")}\n`;
}
