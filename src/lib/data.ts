export const PROJECT_STATUSES = ["Activo", "En pausa", "Completado"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const REGIONS = ["Norteamérica", "Europa", "Latinoamérica", "Asia-Pacífico"] as const;
export type Region = (typeof REGIONS)[number];

export interface Project {
  id: string;
  name: string;
  team: string;
  region: Region;
  status: ProjectStatus;
  progress: number;
  budget: number;
  updated: string;
}

export const PROJECTS: Project[] = [
  {
    id: "atlas",
    name: "Atlas Design System",
    team: "Plataforma",
    region: "Europa",
    status: "Activo",
    progress: 78,
    budget: 240,
    updated: "2026-12-18",
  },
  {
    id: "aurora",
    name: "Aurora Analytics",
    team: "Data",
    region: "Norteamérica",
    status: "Activo",
    progress: 64,
    budget: 310,
    updated: "2026-12-15",
  },
  {
    id: "brisa",
    name: "Brisa Mobile",
    team: "Producto",
    region: "Latinoamérica",
    status: "En pausa",
    progress: 42,
    budget: 180,
    updated: "2026-12-10",
  },
  {
    id: "cobalto",
    name: "Cobalto Cloud",
    team: "Infraestructura",
    region: "Asia-Pacífico",
    status: "Activo",
    progress: 55,
    budget: 420,
    updated: "2026-12-19",
  },
  {
    id: "delta",
    name: "Delta Commerce",
    team: "Crecimiento",
    region: "Europa",
    status: "Completado",
    progress: 100,
    budget: 150,
    updated: "2026-11-28",
  },
  {
    id: "eclipse",
    name: "Eclipse Docs",
    team: "Developer Experience",
    region: "Norteamérica",
    status: "Activo",
    progress: 83,
    budget: 95,
    updated: "2026-12-17",
  },
  {
    id: "faro",
    name: "Faro Observabilidad",
    team: "SRE",
    region: "Latinoamérica",
    status: "Activo",
    progress: 71,
    budget: 210,
    updated: "2026-12-16",
  },
  {
    id: "grana",
    name: "Grana Finanzas",
    team: "Pagos",
    region: "Europa",
    status: "En pausa",
    progress: 38,
    budget: 275,
    updated: "2026-12-08",
  },
  {
    id: "horizonte",
    name: "Horizonte IA",
    team: "Investigación",
    region: "Norteamérica",
    status: "Activo",
    progress: 47,
    budget: 520,
    updated: "2026-12-20",
  },
  {
    id: "indigo",
    name: "Índigo Seguridad",
    team: "Confianza",
    region: "Asia-Pacífico",
    status: "Completado",
    progress: 100,
    budget: 130,
    updated: "2026-11-22",
  },
  {
    id: "jade",
    name: "Jade Sostenibilidad",
    team: "Operaciones",
    region: "Latinoamérica",
    status: "Activo",
    progress: 59,
    budget: 165,
    updated: "2026-12-14",
  },
  {
    id: "kaizen",
    name: "Kaizen Automatización",
    team: "Plataforma",
    region: "Asia-Pacífico",
    status: "En pausa",
    progress: 26,
    budget: 145,
    updated: "2026-12-05",
  },
  {
    id: "lumen",
    name: "Lumen Portales",
    team: "Producto",
    region: "Europa",
    status: "Completado",
    progress: 100,
    budget: 170,
    updated: "2026-11-30",
  },
  {
    id: "marea",
    name: "Marea Logística",
    team: "Operaciones",
    region: "Norteamérica",
    status: "Activo",
    progress: 68,
    budget: 230,
    updated: "2026-12-18",
  },
];

export const REGION_LOCATIONS: Record<Region, [number, number]> = {
  Norteamérica: [39.8, -98.6],
  Europa: [50.1, 10.0],
  Latinoamérica: [-14.2, -51.9],
  "Asia-Pacífico": [1.35, 103.82],
};

export const STATUS_COLORS: Record<ProjectStatus, string> = {
  Activo: "brand",
  "En pausa": "status-warning",
  Completado: "status-ok",
};

export function formatBudget(value: number): string {
  return `${value} k€`;
}

export function formatDate(value: string): string {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

export interface ProjectFilters {
  query: string;
  status: ProjectStatus | "Todos";
  region: Region | "Todas";
}

export function filterProjects(projects: readonly Project[], filters: ProjectFilters): Project[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return projects.filter((project) => {
    if (filters.status !== "Todos" && project.status !== filters.status) return false;
    if (filters.region !== "Todas" && project.region !== filters.region) return false;
    if (!normalizedQuery) return true;
    return (
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.team.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface ProjectSort {
  property: keyof Project;
  direction: "asc" | "desc";
}

export function sortProjects(projects: readonly Project[], sort: ProjectSort): Project[] {
  const multiplier = sort.direction === "asc" ? 1 : -1;
  return [...projects].sort((a, b) => {
    const left = a[sort.property];
    const right = b[sort.property];
    if (typeof left === "number" && typeof right === "number") {
      return (left - right) * multiplier;
    }
    return String(left).localeCompare(String(right), "es", { sensitivity: "base" }) * multiplier;
  });
}

export function averageProgress(projects: readonly Project[]): number {
  if (projects.length === 0) return 0;
  const total = projects.reduce((sum, project) => sum + project.progress, 0);
  return Math.round(total / projects.length);
}

export function totalBudget(projects: readonly Project[]): number {
  return projects.reduce((sum, project) => sum + project.budget, 0);
}

export function uniqueTeams(projects: readonly Project[]): number {
  return new Set(projects.map((project) => project.team)).size;
}
