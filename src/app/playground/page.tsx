import type { Metadata } from "next";
import { ThemePlayground } from "@/components/playground/theme-playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Laboratorio de tema Grommet: modo claro/oscuro/sistema, paletas accesibles, densidad, radio, movimiento y snippet copiable.",
};

export default function PlaygroundPage() {
  return <ThemePlayground />;
}
