import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { useTheme } from "@/lib/theme-context";
import {
  DEFAULT_THEME_SETTINGS,
  STORAGE_KEY,
  serializeThemeSettings,
  type ThemeSettings,
} from "@/lib/theme-settings";

function Probe() {
  const { settings, resolvedMode, storageStatus, updateSettings, resetSettings } = useTheme();
  return (
    <div>
      <output data-testid="probe">
        {settings.mode}|{settings.accent}|{settings.density}|{settings.radius}|
        {String(settings.reduceMotion)}|{resolvedMode}|{storageStatus}
      </output>
      <button onClick={() => updateSettings({ mode: "dark", accent: "coral" })}>Cambiar</button>
      <button onClick={() => updateSettings({ reduceMotion: true })}>Movimiento</button>
      <button onClick={resetSettings}>Reset</button>
    </div>
  );
}

describe("ThemeProvider", () => {
  it("arranca con los valores por defecto y marca el almacenamiento como guardado", async () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await waitFor(() =>
      expect(screen.getByTestId("probe")).toHaveTextContent(
        "system|violeta|comoda|medio|false|light|saved",
      ),
    );
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual(DEFAULT_THEME_SETTINGS);
    });
  });

  it("restaura ajustes guardados y resuelve el modo oscuro", async () => {
    const saved: ThemeSettings = {
      mode: "dark",
      accent: "bosque",
      density: "amplia",
      radius: "grande",
      reduceMotion: true,
    };
    window.localStorage.setItem(STORAGE_KEY, serializeThemeSettings(saved));

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await waitFor(() =>
      expect(screen.getByTestId("probe")).toHaveTextContent(
        "dark|bosque|amplia|grande|true|dark|saved",
      ),
    );
    expect(document.documentElement.dataset.themeMode).toBe("dark");
    expect(document.documentElement.dataset.motion).toBe("off");
  });

  it("ignora JSON corrupto y vuelve a los valores por defecto", async () => {
    window.localStorage.setItem(STORAGE_KEY, "{json roto");

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await waitFor(() =>
      expect(screen.getByTestId("probe")).toHaveTextContent(
        "system|violeta|comoda|medio|false|light|saved",
      ),
    );
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual(DEFAULT_THEME_SETTINGS);
    });
  });

  it("funciona en memoria si localStorage no está disponible", async () => {
    const user = userEvent.setup();
    const getItem = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("probe")).toHaveTextContent(/unavailable$/));
    await user.click(screen.getByRole("button", { name: "Cambiar" }));
    await user.click(screen.getByRole("button", { name: "Movimiento" }));
    expect(screen.getByTestId("probe")).toHaveTextContent(
      "dark|coral|comoda|medio|true|dark|unavailable",
    );
    expect(getItem).toHaveBeenCalled();
    expect(setItem).not.toHaveBeenCalled();

    getItem.mockRestore();
    setItem.mockRestore();
  });

  it("responde al cambio de preferencia del sistema con el modo sistema", async () => {
    let listener: ((event: MediaQueryListEvent) => void) | undefined;
    const media = {
      matches: true,
      media: "(prefers-color-scheme: dark)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn((_type: string, callback: (event: MediaQueryListEvent) => void) => {
        listener = callback;
      }),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
    const matchMedia = vi.fn().mockReturnValue(media);
    Object.defineProperty(window, "matchMedia", { writable: true, value: matchMedia });

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await waitFor(() =>
      expect(screen.getByTestId("probe")).toHaveTextContent(
        "system|violeta|comoda|medio|false|dark|saved",
      ),
    );
    expect(document.documentElement.dataset.themeMode).toBe("dark");

    act(() => {
      listener?.({ matches: false } as MediaQueryListEvent);
    });
    await waitFor(() =>
      expect(screen.getByTestId("probe")).toHaveTextContent(
        "system|violeta|comoda|medio|false|light|saved",
      ),
    );
    expect(media.removeEventListener).toBeDefined();
  });

  it("persiste cambios y restablece los valores por defecto", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("probe")).toHaveTextContent(/saved$/));

    await user.click(screen.getByRole("button", { name: "Cambiar" }));
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toMatchObject({
        mode: "dark",
        accent: "coral",
      });
    });
    expect(document.documentElement.dataset.themeMode).toBe("dark");

    await user.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(screen.getByTestId("probe")).toHaveTextContent(
        "system|violeta|comoda|medio|false|light|saved",
      ),
    );
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual(DEFAULT_THEME_SETTINGS);
    });
  });

  it("lanza un error claro si useTheme se usa fuera del provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() => render(<Probe />)).toThrow("useTheme debe usarse dentro de <ThemeProvider>.");
    consoleError.mockRestore();
  });
});
