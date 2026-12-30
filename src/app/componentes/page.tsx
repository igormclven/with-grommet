import type { Metadata } from "next";
import { ComponentGallery } from "@/components/showcase/component-gallery";

export const metadata: Metadata = {
  title: "Componentes",
  description:
    "Galería interactiva de componentes Grommet: layout, formularios, feedback, overlays, navegación y flujos.",
};

export default function ComponentesPage() {
  return <ComponentGallery />;
}
