import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DataExplorer } from "@/components/data/data-explorer";
import {
  PROJECTS,
  averageProgress,
  filterProjects,
  formatBudget,
  formatDate,
  sortProjects,
  totalBudget,
  uniqueTeams,
} from "@/lib/data";
import { renderWithProviders } from "./test-utils";

function bodyRows() {
  return document.querySelectorAll("tbody tr");
}

describe("utilidades de datos", () => {
  it("filtra por texto, estado y región", () => {
    expect(filterProjects(PROJECTS, { query: "", status: "Todos", region: "Todas" })).toHaveLength(
      14,
    );
    expect(
      filterProjects(PROJECTS, { query: "data", status: "Todos", region: "Todas" }).map(
        (project) => project.name,
      ),
    ).toEqual(["Aurora Analytics"]);
    expect(
      filterProjects(PROJECTS, { query: "", status: "En pausa", region: "Todas" }),
    ).toHaveLength(3);
    expect(filterProjects(PROJECTS, { query: "", status: "Todos", region: "Europa" })).toHaveLength(
      4,
    );
    expect(
      filterProjects(PROJECTS, { query: "atlas", status: "Activo", region: "Europa" }).map(
        (project) => project.id,
      ),
    ).toEqual(["atlas"]);
  });

  it("ordena sin mutar la lista original", () => {
    const firstBefore = PROJECTS[0].id;
    const ascending = sortProjects(PROJECTS, { property: "name", direction: "asc" });
    expect(ascending[0].name).toBe("Atlas Design System");
    expect(sortProjects(PROJECTS, { property: "name", direction: "desc" })[0].name).toBe(
      "Marea Logística",
    );
    expect(sortProjects(PROJECTS, { property: "progress", direction: "desc" })[0].progress).toBe(
      100,
    );
    expect(PROJECTS[0].id).toBe(firstBefore);
  });

  it("calcula métricas y formatos deterministas", () => {
    expect(averageProgress([])).toBe(0);
    expect(averageProgress(PROJECTS)).toBe(67);
    expect(totalBudget(PROJECTS)).toBe(3240);
    expect(uniqueTeams(PROJECTS)).toBe(11);
    expect(formatBudget(240)).toBe("240 k€");
    expect(formatDate("2026-12-18")).toBe("18/12/2026");
  });
});

describe("DataExplorer", () => {
  it("muestra la tabla paginada, el resumen y las visualizaciones", async () => {
    renderWithProviders(<DataExplorer />);

    expect(screen.getByRole("heading", { name: "Explorador de proyectos" })).toBeInTheDocument();
    expect(screen.getByTestId("result-count")).toHaveTextContent("14 resultados en total");
    expect(bodyRows()).toHaveLength(6);
    expect(screen.getByTestId("summary-cards")).toHaveTextContent("14 de 14");
    expect(screen.getByTestId("summary-cards")).toHaveTextContent("67%");
    expect(screen.getByTestId("summary-cards")).toHaveTextContent("3240 k€");
    expect(screen.getByText("Avance medio por región")).toBeInTheDocument();
    expect(screen.getByText("Distribución por estado")).toBeInTheDocument();
    expect(screen.getByTestId("world-map").querySelector("svg")).toBeInTheDocument();
  });

  it("filtra por región, búsqueda, estado y limpia filtros", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DataExplorer />);

    const regionGroup = screen.getByTestId("region-filters");
    await user.click(within(regionGroup).getByRole("button", { name: "Europa" }));
    expect(screen.getByTestId("result-count")).toHaveTextContent(
      "4 resultados con los filtros activos",
    );
    expect(bodyRows()).toHaveLength(4);
    expect(screen.getByText(/Región seleccionada:/)).toHaveTextContent(
      "Región seleccionada: Europa",
    );

    const search = screen.getByLabelText("Buscar proyecto o equipo");
    await user.type(search, "atlas");
    await waitFor(() => {
      expect(screen.getByTestId("result-count")).toHaveTextContent(
        "1 resultado con los filtros activos",
      );
    });
    expect(bodyRows()).toHaveLength(1);
    expect(bodyRows()[0]).toHaveTextContent("Atlas Design System");

    await user.clear(search);
    await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));
    expect(screen.getByTestId("result-count")).toHaveTextContent("14 resultados en total");

    await user.click(screen.getByRole("button", { name: /Filtrar por estado/ }));
    await user.click(await screen.findByRole("option", { name: "En pausa" }));
    expect(screen.getByTestId("result-count")).toHaveTextContent(
      "3 resultados con los filtros activos",
    );
    expect(bodyRows()).toHaveLength(3);
  });

  it("muestra el estado vacío y lo recupera con limpiar filtros", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DataExplorer />);

    await user.type(screen.getByLabelText("Buscar proyecto o equipo"), "zzzz");
    expect(await screen.findByTestId("empty-state")).toHaveTextContent("Sin resultados");
    expect(bodyRows()).toHaveLength(0);

    await user.click(
      within(screen.getByTestId("empty-state")).getByRole("button", {
        name: "Limpiar filtros",
      }),
    );
    await waitFor(() => {
      expect(screen.queryByTestId("empty-state")).not.toBeInTheDocument();
    });
    expect(screen.getByTestId("result-count")).toHaveTextContent("14 resultados en total");
    expect(bodyRows()).toHaveLength(6);
  });

  it("ordena con el encabezado y pagina resultados", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DataExplorer />);

    const projectHeader = screen.getAllByRole("columnheader")[0];
    const sortButton = within(projectHeader).getByRole("button");
    await user.click(sortButton);
    expect(bodyRows()[0]).toHaveTextContent("Marea Logística");
    await user.click(sortButton);
    expect(bodyRows()[0]).toHaveTextContent("Atlas Design System");

    const pagination = screen.getByRole("navigation", { name: "Paginación de proyectos" });
    await user.click(within(pagination).getByRole("button", { name: "Go to page 2" }));
    expect(screen.getByText("Página 2 de 3")).toBeInTheDocument();
    expect(bodyRows()[0]).toHaveTextContent("Faro Observabilidad");
  });

  it("filtra al pulsar un marcador del WorldMap", async () => {
    const { container } = renderWithProviders(<DataExplorer />);
    const markers = await waitFor(() => {
      const elements = container.querySelectorAll('[data-testid="world-map"] [role="button"]');
      expect(elements.length).toBeGreaterThanOrEqual(4);
      return elements;
    });
    fireEvent.click(markers[1]);
    expect(screen.getByTestId("result-count")).toHaveTextContent(
      "4 resultados con los filtros activos",
    );
    expect(screen.getByText(/Región seleccionada:/)).toHaveTextContent(
      "Región seleccionada: Europa",
    );
  });
});
