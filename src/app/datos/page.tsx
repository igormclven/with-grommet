import type { Metadata } from "next";
import { DataExplorer } from "@/components/data/data-explorer";

export const metadata: Metadata = {
  title: "Datos",
  description:
    "Explorador de proyectos con DataTable, DataChart, Chart, WorldMap, filtros, orden y paginación usando Grommet.",
};

export default function DatosPage() {
  return <DataExplorer />;
}
