import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThemePlayground } from "@/components/playground/theme-playground";
import { STORAGE_KEY } from "@/lib/theme-settings";
import { renderWithProviders } from "./test-utils";

describe("ThemePlayground", () => {
  it("muestra la vista previa, los controles y el snippet inicial", async () => {
    renderWithProviders(<ThemePlayground />);

    expect(
      screen.getByRole("heading", { name: "Diseña el tema de Grommet en vivo" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("playground-controls")).toBeInTheDocument();
    expect(screen.getByTestId("playground-preview")).toBeInTheDocument();
    expect(await screen.findByTestId("storage-status")).toHaveTextContent(
      "Preferencias guardadas en localStorage.",
    );
    const snippet = screen.getByTestId("theme-snippet");
    expect(snippet).toHaveTextContent("generate(24, 6)");
    expect(snippet).toHaveTextContent('themeMode="light"');
    expect(snippet).toHaveTextContent("#5B3BB5");
  });

  it("actualiza tema, atributos del documento, snippet y almacenamiento", async () => {
    renderWithProviders(<ThemePlayground />);
    await screen.findByText("Preferencias guardadas en localStorage.");

    fireEvent.click(screen.getByLabelText("Oscuro"));
    fireEvent.click(screen.getByLabelText("Océano"));
    fireEvent.click(screen.getByLabelText("Compacta"));
    fireEvent.click(screen.getByLabelText("Grande"));
    fireEvent.click(screen.getByLabelText("Reducir animaciones"));

    await waitFor(() => {
      expect(document.documentElement.dataset.themeMode).toBe("dark");
    });
    expect(document.documentElement.dataset.motion).toBe("off");

    const snippet = screen.getByTestId("theme-snippet");
    expect(snippet).toHaveTextContent('themeMode="dark"');
    expect(snippet).toHaveTextContent("generate(20, 6)");
    expect(snippet).toHaveTextContent('radius: "22px"');
    expect(snippet).toHaveTextContent('light: "#006B82"');
    expect(snippet).toHaveTextContent("animation:");

    await waitFor(() => {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
      expect(stored).toMatchObject({
        mode: "dark",
        accent: "oceano",
        density: "compacta",
        radius: "grande",
        reduceMotion: true,
      });
    });

    expect(screen.getByTestId("playground-preview")).toHaveTextContent("(Oscuro)");
    expect(screen.getByTestId("playground-preview")).toHaveTextContent(
      "Océano · Compacta · radio grande",
    );
  });

  it("restablece los valores por defecto", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ThemePlayground />);
    await screen.findByText("Preferencias guardadas en localStorage.");

    fireEvent.click(screen.getByLabelText("Oscuro"));
    fireEvent.click(screen.getByLabelText("Bosque"));
    await waitFor(() => {
      expect(screen.getByTestId("theme-snippet")).toHaveTextContent("#1B6B45");
    });

    await user.click(screen.getByRole("button", { name: "Restablecer" }));
    await waitFor(() => {
      expect(screen.getByTestId("theme-snippet")).toHaveTextContent('themeMode="light"');
    });
    expect(screen.getByTestId("theme-snippet")).toHaveTextContent("generate(24, 6)");
    expect(screen.getByTestId("theme-snippet")).toHaveTextContent("#5B3BB5");
    expect(screen.getByLabelText("Oscuro")).not.toBeChecked();
    expect(screen.getByLabelText("Sistema")).toBeChecked();
  });

  it("copia el snippet con la API del portapapeles", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderWithProviders(<ThemePlayground />);
    await screen.findByText("Preferencias guardadas en localStorage.");

    await user.click(screen.getByRole("button", { name: "Copiar snippet" }));
    await waitFor(() => {
      expect(screen.getByTestId("copy-status")).toHaveTextContent(
        "Snippet copiado al portapapeles.",
      );
    });
    expect(writeText).toHaveBeenCalledWith(screen.getByTestId("theme-snippet").textContent);
    expect(screen.getByRole("button", { name: "Copiado" })).toBeInTheDocument();
  });

  it("usa execCommand como fallback si clipboard falla", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockRejectedValue(new Error("sin permiso"));
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: execCommand,
    });

    renderWithProviders(<ThemePlayground />);
    await screen.findByText("Preferencias guardadas en localStorage.");

    await user.click(screen.getByRole("button", { name: "Copiar snippet" }));
    await waitFor(() => {
      expect(screen.getByTestId("copy-status")).toHaveTextContent(
        "Snippet copiado al portapapeles.",
      );
    });
    expect(writeText).toHaveBeenCalled();
    expect(execCommand).toHaveBeenCalledWith("copy");
  });

  it("muestra error y permite reintentar si no hay forma de copiar", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    });
    const execCommand = vi.fn().mockReturnValue(false);
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: execCommand,
    });

    renderWithProviders(<ThemePlayground />);
    await screen.findByText("Preferencias guardadas en localStorage.");

    await user.click(screen.getByRole("button", { name: "Copiar snippet" }));
    await waitFor(() => {
      expect(screen.getByTestId("copy-status")).toHaveTextContent(
        "No se pudo copiar automáticamente.",
      );
    });
    expect(screen.getByRole("button", { name: "Reintentar copia" })).toBeInTheDocument();
  });

  it("avisa cuando el almacenamiento está bloqueado y sigue funcionando en memoria", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });

    renderWithProviders(<ThemePlayground />);

    expect(
      await screen.findByText("Almacenamiento no disponible", {}, { timeout: 2000 }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("playground-controls")).toHaveTextContent(
      "Los cambios funcionan en memoria, pero no se guardarán al recargar la página.",
    );

    fireEvent.click(screen.getByLabelText("Oscuro"));
    await waitFor(() => {
      expect(document.documentElement.dataset.themeMode).toBe("dark");
    });
  });
});
