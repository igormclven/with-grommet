export const STORAGE_KEY = "with-grommet:lab-settings";

export const THEME_MODES = ["light", "dark", "system"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const ACCENT_IDS = ["violeta", "oceano", "bosque", "coral"] as const;
export type AccentId = (typeof ACCENT_IDS)[number];

export const DENSITY_IDS = ["compacta", "comoda", "amplia"] as const;
export type DensityId = (typeof DENSITY_IDS)[number];

export const RADIUS_IDS = ["ninguno", "pequeno", "medio", "grande"] as const;
export type RadiusId = (typeof RADIUS_IDS)[number];

export interface ThemeSettings {
  mode: ThemeMode;
  accent: AccentId;
  density: DensityId;
  radius: RadiusId;
  reduceMotion: boolean;
}

export interface AccentOption {
  id: AccentId;
  label: string;
  description: string;
  light: string;
  dark: string;
}

export const ACCENTS: readonly AccentOption[] = [
  {
    id: "violeta",
    label: "Violeta",
    description: "El morado clásico de Grommet, con contraste AA en claro y oscuro.",
    light: "#5B3BB5",
    dark: "#C9B8FF",
  },
  {
    id: "oceano",
    label: "Océano",
    description: "Azul petróleo para interfaces técnicas y paneles de datos.",
    light: "#006B82",
    dark: "#7ADCEB",
  },
  {
    id: "bosque",
    label: "Bosque",
    description: "Verde profundo para productos colaborativos y sostenibles.",
    light: "#1B6B45",
    dark: "#86D8AD",
  },
  {
    id: "coral",
    label: "Coral",
    description: "Terracota cálida para marcas editoriales y creativas.",
    light: "#A33F2B",
    dark: "#FFB09E",
  },
] as const;

export interface DensityOption {
  id: DensityId;
  label: string;
  description: string;
  baseSpacing: number;
}

export const DENSITIES: readonly DensityOption[] = [
  {
    id: "compacta",
    label: "Compacta",
    description: "20 px de unidad base: más contenido en pantalla.",
    baseSpacing: 20,
  },
  {
    id: "comoda",
    label: "Cómoda",
    description: "24 px de unidad base: el equilibrio por defecto de Grommet.",
    baseSpacing: 24,
  },
  {
    id: "amplia",
    label: "Amplia",
    description: "28 px de unidad base: más aire y jerarquía tipográfica.",
    baseSpacing: 28,
  },
] as const;

export interface RadiusOption {
  id: RadiusId;
  label: string;
  value: string;
  checkRadius: string;
}

export const RADII: readonly RadiusOption[] = [
  { id: "ninguno", label: "Ninguno", value: "0px", checkRadius: "0px" },
  { id: "pequeno", label: "Pequeño", value: "6px", checkRadius: "2px" },
  { id: "medio", label: "Medio", value: "12px", checkRadius: "4px" },
  { id: "grande", label: "Grande", value: "22px", checkRadius: "6px" },
] as const;

export const THEME_MODE_LABELS: Record<ThemeMode, string> = {
  light: "Claro",
  dark: "Oscuro",
  system: "Sistema",
};

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  mode: "system",
  accent: "violeta",
  density: "comoda",
  radius: "medio",
  reduceMotion: false,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function includes<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === "string" && values.includes(value as T);
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return includes(THEME_MODES, value);
}

export function isAccentId(value: unknown): value is AccentId {
  return includes(ACCENT_IDS, value);
}

export function isDensityId(value: unknown): value is DensityId {
  return includes(DENSITY_IDS, value);
}

export function isRadiusId(value: unknown): value is RadiusId {
  return includes(RADIUS_IDS, value);
}

export function parseThemeSettings(input: unknown): ThemeSettings | null {
  if (!isRecord(input)) return null;

  let found = false;
  const settings: ThemeSettings = { ...DEFAULT_THEME_SETTINGS };

  if (isThemeMode(input.mode)) {
    settings.mode = input.mode;
    found = true;
  }
  if (isAccentId(input.accent)) {
    settings.accent = input.accent;
    found = true;
  }
  if (isDensityId(input.density)) {
    settings.density = input.density;
    found = true;
  }
  if (isRadiusId(input.radius)) {
    settings.radius = input.radius;
    found = true;
  }
  if (typeof input.reduceMotion === "boolean") {
    settings.reduceMotion = input.reduceMotion;
    found = true;
  }

  return found ? settings : null;
}

export function parseStoredSettings(raw: string | null): ThemeSettings | null {
  if (!raw) return null;
  try {
    return parseThemeSettings(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function serializeThemeSettings(settings: ThemeSettings): string {
  return JSON.stringify(settings);
}

export function resolveThemeMode(mode: ThemeMode, systemDark: boolean): "light" | "dark" {
  if (mode === "system") return systemDark ? "dark" : "light";
  return mode;
}

export function getAccent(id: AccentId): AccentOption {
  return ACCENTS.find((accent) => accent.id === id) ?? ACCENTS[0];
}

export function getDensity(id: DensityId): DensityOption {
  return DENSITIES.find((density) => density.id === id) ?? DENSITIES[1];
}

export function getRadius(id: RadiusId): RadiusOption {
  return RADII.find((radius) => radius.id === id) ?? RADII[2];
}

export function isThemeSettings(value: unknown): value is ThemeSettings {
  if (!isRecord(value)) return false;
  return (
    isThemeMode(value.mode) &&
    isAccentId(value.accent) &&
    isDensityId(value.density) &&
    isRadiusId(value.radius) &&
    typeof value.reduceMotion === "boolean"
  );
}
