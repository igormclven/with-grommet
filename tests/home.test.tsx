import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/components/home/home-page";
import { StreamingFallback } from "@/components/home/streaming-fallback";
import { StreamingPanel } from "@/components/home/streaming-panel";
import { renderWithProviders } from "./test-utils";

describe("HomePage", () => {
  it("muestra el hero, la vista previa del tema y las tarjetas de acceso", () => {
    renderWithProviders(<HomePage streaming={<StreamingPanel />} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Grommet is awesome!" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("hero-preview")).toHaveTextContent("Vista previa del tema");
    expect(screen.getByTestId("hero-preview")).toHaveTextContent("Modo claro activo");
    expect(screen.getByTestId("hero-preview")).toHaveTextContent("Violeta · Cómoda · radio medio");

    const links = screen.getAllByRole("link");
    for (const href of ["/componentes", "/playground", "/datos"]) {
      expect(links.some((link) => link.getAttribute("href") === href)).toBe(true);
    }
    expect(screen.getByRole("link", { name: "Ver componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
    expect(screen.getByRole("link", { name: "Explorar datos" })).toHaveAttribute("href", "/datos");
  });

  it("conserva el guiño al ejemplo original y documenta la migración", () => {
    renderWithProviders(<HomePage streaming={<StreamingPanel />} />);

    expect(screen.getByText(/Misma esencia, otra arquitectura/)).toBeInTheDocument();
    expect(screen.getByText(/pages\/_app\.js \(2022\)/)).toBeInTheDocument();
    expect(screen.getByText(/pages\/_document\.js \(2022\)/)).toBeInTheDocument();
    expect(screen.getAllByText(/StyledComponentsRegistry/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/useServerInsertedHTML/).length).toBeGreaterThan(0);
  });

  it("permite interactuar con los controles de la vista previa", () => {
    renderWithProviders(<HomePage streaming={<StreamingPanel />} />);

    const checkbox = screen.getByLabelText("Opción de ejemplo");
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it("renderiza el panel y el fallback de streaming", () => {
    const { unmount } = renderWithProviders(<StreamingPanel />);
    expect(screen.getByText("Chunk transmitido y estilizado correctamente")).toBeInTheDocument();
    expect(screen.getByLabelText("Medidor de barra con valor 100 de 100")).toBeInTheDocument();
    unmount();

    renderWithProviders(<StreamingFallback />);
    expect(screen.getByText("Renderizando comprobación de SSR en streaming…")).toBeInTheDocument();
  });
});
