import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NotFoundView, RouteError, RouteLoading } from "@/components/states";
import { renderWithProviders } from "./test-utils";

describe("estados de ruta", () => {
  it("muestra la vista de carga accesible", () => {
    renderWithProviders(<RouteLoading />);

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-busy", "true");
    expect(status).toHaveTextContent("Cargando página…");
  });

  it("muestra el error, la referencia y permite reintentar", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    renderWithProviders(<RouteError reset={reset} digest="abc123" />);

    expect(
      screen.getByRole("heading", { name: "No se pudo cargar esta sección" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Referencia: abc123")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it("muestra la página 404 con enlaces de recuperación", () => {
    renderWithProviders(<NotFoundView />);

    expect(screen.getByRole("heading", { name: "Esta página no existe" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Ver componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
  });
});
