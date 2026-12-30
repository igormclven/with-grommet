import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { FeedbackShowcase } from "@/components/showcase/feedback-showcase";
import { FormShowcase } from "@/components/showcase/form-showcase";
import { LayoutShowcase } from "@/components/showcase/layout-showcase";
import { NavigationShowcase } from "@/components/showcase/navigation-showcase";
import { renderWithProviders } from "./test-utils";

describe("LayoutShowcase", () => {
  it("muestra layout, tipografía, tarjetas y breakpoint responsive", () => {
    renderWithProviders(<LayoutShowcase />);

    expect(
      screen.getByRole("heading", { name: "Box, Grid, Stack y ResponsiveContext" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Norte")).toBeInTheDocument();
    expect(screen.getByText("Stack")).toBeInTheDocument();
    expect(screen.getByText("Título de sección")).toBeInTheDocument();
    expect(screen.getByText("Equipo Grommet")).toBeInTheDocument();
    expect(screen.getByText("Breakpoint actual:")).toBeInTheDocument();
    expect(screen.getByTestId("demo-responsive")).toHaveTextContent("medium");
  });
});

describe("FormShowcase", () => {
  it("valida al enviar, muestra errores y no envía con campos incompletos", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FormShowcase />);

    await user.click(screen.getByRole("button", { name: "Enviar solicitud" }));

    expect(await screen.findByText("Escribe tu nombre.")).toBeInTheDocument();
    expect(screen.getByText("Introduce un correo válido.")).toBeInTheDocument();
    expect(screen.getByText("Selecciona un rol.")).toBeInTheDocument();
    expect(screen.getByText("Cuenta un poco más (mínimo 10 caracteres).")).toBeInTheDocument();
    expect(screen.queryByTestId("form-result")).not.toBeInTheDocument();
  });

  it("envía el formulario válido, resume los valores y permite limpiar", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FormShowcase />);

    await user.type(screen.getByLabelText("Nombre"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Correo"), "ada@ejemplo.com");

    await user.click(screen.getByRole("button", { name: "Selecciona un rol" }));
    await user.click(await screen.findByRole("option", { name: "Ingeniería" }));

    await user.type(
      screen.getByLabelText("Mensaje"),
      "Quiero construir un laboratorio accesible con Grommet.",
    );
    await user.click(screen.getByLabelText("Quiero recibir novedades del laboratorio"));
    await user.click(screen.getByRole("button", { name: "Enviar solicitud" }));

    const result = await screen.findByTestId("form-result");
    expect(result).toHaveTextContent("Solicitud registrada");
    expect(result).toHaveTextContent("Ada Lovelace");
    expect(result).toHaveTextContent("ada@ejemplo.com");
    expect(result).toHaveTextContent("Ingeniería");
    expect(result).toHaveTextContent("Novedades: Sí");

    await user.click(screen.getByRole("button", { name: "Limpiar" }));
    await waitFor(() => {
      expect(screen.queryByTestId("form-result")).not.toBeInTheDocument();
    });
    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Correo")).toHaveValue("");
  });

  it("muestra el resumen de controles del formulario", () => {
    renderWithProviders(<FormShowcase />);
    expect(screen.getByText("MaskedInput")).toBeInTheDocument();
    expect(screen.getByText("DateInput")).toBeInTheDocument();
    expect(screen.getByText("RangeInput")).toBeInTheDocument();
  });
});

describe("FeedbackShowcase", () => {
  it("abre y cierra la capa con Escape, confirma y actualiza el estado", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FeedbackShowcase />);

    expect(screen.getByLabelText("Medidor de barra con valor 68 de 100")).toBeInTheDocument();
    expect(screen.getByLabelText("Medidor circular con valor 82 de 100")).toBeInTheDocument();

    const openButton = screen.getByRole("button", { name: "Abrir capa modal" });
    await user.click(openButton);
    const dialog = await screen.findByRole("dialog", { name: "Confirmar acción" });
    expect(dialog).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: "Escape", code: "Escape", keyCode: 27, which: 27 });
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Confirmar acción" })).not.toBeInTheDocument();
    });

    await user.click(openButton);
    const openedAgain = await screen.findByRole("dialog", { name: "Confirmar acción" });
    await user.click(withinDialog(openedAgain, "Confirmar"));
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Confirmar acción" })).not.toBeInTheDocument();
    });
    expect(await screen.findByTestId("layer-status")).toHaveTextContent(
      "Acción confirmada desde la capa modal.",
    );
    expect(screen.getByText("Todo listo")).toBeInTheDocument();
  });

  it("descarta la notificación principal y permite mostrarla de nuevo", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FeedbackShowcase />);

    const dismissButtons = screen.getAllByRole("button", { name: "Descartar notificación" });
    await user.click(dismissButtons[0]);
    await waitFor(() => {
      expect(screen.queryByText("Todo listo")).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Mostrar notificación" }));
    expect(await screen.findByText("Todo listo")).toBeInTheDocument();
  });
});

function withinDialog(dialog: HTMLElement, name: string) {
  const button = Array.from(dialog.querySelectorAll("button")).find(
    (element) => element.textContent?.trim() === name,
  );
  if (!button) throw new Error(`No se encontró el botón ${name} dentro del diálogo.`);
  return button;
}

describe("NavigationShowcase", () => {
  it("cuenta clics, ejecuta acciones del menú y cambia de pestaña", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavigationShowcase />);

    await user.click(screen.getByRole("button", { name: "Acción principal" }));
    await user.click(screen.getByRole("button", { name: "Añadir elemento" }));
    expect(screen.getByTestId("click-count")).toHaveTextContent("Clics registrados: 2");

    await user.click(screen.getByRole("button", { name: "Abrir menú" }));
    await user.click(await screen.findByText("Exportar CSV"));
    await waitFor(() => {
      expect(screen.getByTestId("menu-status")).toHaveTextContent("Exportación CSV preparada.");
    });

    await user.click(screen.getByRole("tab", { name: "SSR" }));
    expect(await screen.findByText("Estilos en el HTML inicial")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "SSR" })).toHaveAttribute("aria-selected", "true");
  });

  it("expande el acordeón y avanza el stepper", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavigationShowcase />);

    const panel = screen.getByRole("button", {
      name: /¿Cómo se sirve el CSS en App Router\?/,
    });
    fireEvent.click(panel);
    expect(await screen.findByText(/ServerStyleSheet y useServerInsertedHTML/)).toBeVisible();

    expect(screen.getByTestId("stepper-current")).toHaveTextContent("Paso 1 de 3: Brief");
    await user.click(screen.getByRole("button", { name: "Siguiente" }));
    expect(screen.getByTestId("stepper-current")).toHaveTextContent("Paso 2 de 3: Tema");
    await user.click(screen.getByRole("button", { name: "Anterior" }));
    expect(screen.getByTestId("stepper-current")).toHaveTextContent("Paso 1 de 3: Brief");
  });
});
