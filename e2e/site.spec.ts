import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

const ROUTES = [
  { path: "/", heading: "Grommet is awesome!" },
  { path: "/componentes", heading: "Componentes de Grommet 2.60" },
  { path: "/playground", heading: "Diseña el tema de Grommet en vivo" },
  { path: "/datos", heading: "Explorador de proyectos" },
] as const;

test("navega por las cuatro rutas sin errores de navegador", async ({ page }) => {
  const errors = trackErrors(page);

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Grommet is awesome!");
  await expect(page.getByTestId("streaming-panel")).toBeVisible();

  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Componentes" }).click();
  await expect(page).toHaveURL(/\/componentes$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Componentes de Grommet 2.60");

  await nav.getByRole("link", { name: "Playground" }).click();
  await expect(page).toHaveURL(/\/playground$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Diseña el tema de Grommet en vivo",
  );

  await nav.getByRole("link", { name: "Datos" }).click();
  await expect(page).toHaveURL(/\/datos$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Explorador de proyectos");

  await nav.getByRole("link", { name: "Inicio" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId("streaming-panel")).toBeVisible();
  expect(errors).toEqual([]);
});

test("sirve estilos de styled-components y contenido en el HTML SSR", async ({ request }) => {
  for (const route of ROUTES) {
    const response = await request.get(route.path);
    expect(response.ok(), `respuesta OK en ${route.path}`).toBe(true);
    const html = await response.text();
    expect(html, `estilos SSR en ${route.path}`).toContain("data-styled");
    expect(html).toContain('data-styled-version="6.7.0"');
    expect(html).toContain(route.heading);
  }

  const home = await (await request.get("/")).text();
  expect(home).toContain("Chunk transmitido y estilizado correctamente");
  expect(home.match(/<style data-styled/g)?.length ?? 0).toBeGreaterThanOrEqual(2);

  const components = await (await request.get("/componentes")).text();
  expect(components).toContain("Form y FormField con validación");
  expect(components).toContain("Abrir capa modal");

  const playground = await (await request.get("/playground")).text();
  expect(playground).toContain("Snippet del tema activo");
  expect(playground).toContain("generate(24, 6)");

  const data = await (await request.get("/datos")).text();
  expect(data).toContain("Atlas Design System");
  expect(data).toContain("Cobertura por región");
});

test("la portada conserva el guiño original y el panel en streaming llega estilizado", async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Grommet is awesome!");
  await expect(
    page.getByRole("heading", { name: "Misma esencia, otra arquitectura" }),
  ).toBeVisible();
  await expect(page.getByText("Pages Router + styled-components 5 (2022)")).toBeVisible();
  await expect(page.getByText("App Router + styled-components 6 (2026)")).toBeVisible();

  await expect(page.getByTestId("streaming-fallback")).toHaveCount(0);
  const panel = page.getByTestId("streaming-panel");
  await expect(panel).toBeVisible();

  const styles = await panel.evaluate((element) => {
    const computed = getComputedStyle(element);
    return {
      background: computed.backgroundColor,
      border: computed.borderTopWidth,
      radius: computed.borderRadius,
      height: element.getBoundingClientRect().height,
    };
  });
  expect(styles.height).toBeGreaterThan(100);
  expect(styles.border).not.toBe("0px");
  expect(styles.radius).not.toBe("0px");
  expect(styles.background).not.toBe("rgba(0, 0, 0, 0)");
  expect(errors).toEqual([]);
});

test("valida, envía y limpia el formulario de la galería", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/componentes");

  await page.getByRole("button", { name: "Enviar solicitud" }).click();
  await expect(page.getByText("Escribe tu nombre.")).toBeVisible();
  await expect(page.getByText("Introduce un correo válido.")).toBeVisible();
  await expect(page.getByText("Selecciona un rol.")).toBeVisible();
  await expect(page.getByText("Cuenta un poco más (mínimo 10 caracteres).")).toBeVisible();

  await page.getByLabel("Nombre").fill("Ada Lovelace");
  await page.getByLabel("Correo").fill("ada@ejemplo.com");
  await page.getByRole("button", { name: "Selecciona un rol" }).click();
  await page.getByRole("option", { name: "Ingeniería" }).click();
  await page.getByLabel("Mensaje").fill("Quiero construir un laboratorio accesible con Grommet.");
  await page.getByText("Quiero recibir novedades del laboratorio", { exact: true }).click();

  await expect(page.getByText("Escribe tu nombre.")).toHaveCount(0);
  await page.getByRole("button", { name: "Enviar solicitud" }).click();

  const result = page.getByTestId("form-result");
  await expect(result).toBeVisible();
  await expect(result).toContainText("Solicitud registrada");
  await expect(result).toContainText("Ada Lovelace");
  await expect(result).toContainText("ada@ejemplo.com");
  await expect(result).toContainText("Ingeniería");
  await expect(result).toContainText("Novedades: Sí");

  await page.getByRole("button", { name: "Limpiar" }).click();
  await expect(result).toHaveCount(0);
  await expect(page.getByLabel("Nombre")).toHaveValue("");
  await expect(page.getByLabel("Correo")).toHaveValue("");
  expect(errors).toEqual([]);
});

test("interactúa con la capa modal, notificaciones, menú, tabs, accordion y stepper", async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto("/componentes");

  const openLayer = page.getByRole("button", { name: "Abrir capa modal" });
  await openLayer.click();
  const dialog = page.getByRole("dialog", { name: "Confirmar acción" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(openLayer).toBeFocused();

  await openLayer.click();
  await page
    .getByRole("dialog", { name: "Confirmar acción" })
    .getByRole("button", { name: "Confirmar" })
    .click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByTestId("layer-status")).toHaveText(
    "Acción confirmada desde la capa modal.",
  );
  await expect(page.getByText("Todo listo")).toBeVisible();

  await page.getByRole("button", { name: "Descartar notificación" }).first().click();
  await expect(page.getByText("Todo listo")).toHaveCount(0);
  await page.getByRole("button", { name: "Mostrar notificación" }).click();
  await expect(page.getByText("Todo listo")).toBeVisible();

  await page.getByRole("button", { name: "Acción principal" }).click();
  await page.getByRole("button", { name: "Añadir elemento" }).click();
  await expect(page.getByTestId("click-count")).toHaveText("Clics registrados: 2");

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.getByText("Exportar CSV", { exact: true }).click();
  await expect(page.getByTestId("menu-status")).toHaveText("Exportación CSV preparada.");

  await page.getByRole("tab", { name: "SSR" }).click();
  await expect(page.getByRole("tab", { name: "SSR" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Estilos en el HTML inicial")).toBeVisible();

  await page.getByRole("button", { name: /¿Cómo se sirve el CSS en App Router\?/ }).click();
  await expect(page.getByText(/ServerStyleSheet y useServerInsertedHTML/)).toBeVisible();

  const stepperDemo = page.getByTestId("demo-stepper-demo");
  await expect(stepperDemo.getByTestId("stepper-current")).toHaveText("Paso 1 de 3: Brief");
  await stepperDemo.getByRole("button", { name: "Siguiente", exact: true }).click();
  await expect(stepperDemo.getByTestId("stepper-current")).toHaveText("Paso 2 de 3: Tema");
  await stepperDemo.getByRole("button", { name: "Anterior", exact: true }).click();
  await expect(stepperDemo.getByTestId("stepper-current")).toHaveText("Paso 1 de 3: Brief");
  expect(errors).toEqual([]);
});

test("cambia, persiste, copia y restablece el tema desde el playground", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/playground");
  await expect(
    page
      .getByTestId("storage-status")
      .filter({ hasText: "Preferencias guardadas en localStorage." }),
  ).toBeVisible();

  const previewButton = page
    .getByTestId("playground-preview")
    .getByRole("button", { name: "Acción principal" });
  const defaultBackground = await previewButton.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  await page.getByText("Oscuro", { exact: true }).click();
  await page.getByText("Océano", { exact: true }).click();
  await page.getByText("Compacta", { exact: true }).click();
  await page.getByText("Grande", { exact: true }).click();
  await page.getByText("Reducir animaciones", { exact: true }).click();

  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.themeMode))
    .toBe("dark");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.getByTestId("theme-snippet")).toContainText('themeMode="dark"');
  await expect(page.getByTestId("theme-snippet")).toContainText("generate(20, 6)");
  await expect(page.getByTestId("theme-snippet")).toContainText('radius: "22px"');
  await expect(page.getByTestId("theme-snippet")).toContainText('light: "#006B82"');
  await expect(page.getByTestId("theme-snippet")).toContainText("animation:");

  const updatedBackground = await previewButton.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  expect(updatedBackground).toBe("rgb(122, 220, 235)");
  expect(updatedBackground).not.toBe(defaultBackground);

  await expect
    .poll(() =>
      page.evaluate(() => JSON.parse(localStorage.getItem("with-grommet:lab-settings") ?? "null")),
    )
    .toMatchObject({
      mode: "dark",
      accent: "oceano",
      density: "compacta",
      radius: "grande",
      reduceMotion: true,
    });

  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          (window as Window & { __copiedText?: string }).__copiedText = text;
        },
      },
    });
  });
  await page.getByRole("button", { name: "Copiar snippet" }).click();
  await expect(page.getByTestId("copy-status")).toContainText("Snippet copiado al portapapeles.");
  const copied = await page.evaluate(
    () => (window as Window & { __copiedText?: string }).__copiedText,
  );
  expect(copied).toBe(await page.getByTestId("theme-snippet").textContent());

  await page.reload();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.themeMode))
    .toBe("dark");
  const restored = await page.evaluate(() => ({
    mode: (document.querySelector('input[name="theme-mode"]:checked') as HTMLInputElement | null)
      ?.value,
    accent: (
      document.querySelector('input[name="theme-accent"]:checked') as HTMLInputElement | null
    )?.value,
    density: (
      document.querySelector('input[name="theme-density"]:checked') as HTMLInputElement | null
    )?.value,
    radius: (
      document.querySelector('input[name="theme-radius"]:checked') as HTMLInputElement | null
    )?.value,
    motion: document.documentElement.dataset.motion,
  }));
  expect(restored).toEqual({
    mode: "dark",
    accent: "oceano",
    density: "compacta",
    radius: "grande",
    motion: "off",
  });

  await page.getByRole("button", { name: "Restablecer" }).click();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.themeMode))
    .toBe("light");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
  await expect(page.getByTestId("theme-snippet")).toContainText('themeMode="light"');
  await expect(page.getByTestId("theme-snippet")).toContainText("generate(24, 6)");
  await expect(page.getByTestId("theme-snippet")).toContainText('light: "#5B3BB5"');
  const afterReset = await page.evaluate(() => ({
    accent: (
      document.querySelector('input[name="theme-accent"]:checked') as HTMLInputElement | null
    )?.value,
    mode: (document.querySelector('input[name="theme-mode"]:checked') as HTMLInputElement | null)
      ?.value,
  }));
  expect(afterReset).toEqual({ accent: "violeta", mode: "system" });
  expect(errors).toEqual([]);
});

test("el modo sistema sigue a prefers-color-scheme y reduce animaciones", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/playground");
  await expect(
    page
      .getByTestId("storage-status")
      .filter({ hasText: "Preferencias guardadas en localStorage." }),
  ).toBeVisible();

  await page.emulateMedia({ colorScheme: "dark" });
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.themeMode))
    .toBe("dark");
  await expect(page.getByTestId("theme-snippet")).toContainText('themeMode="dark"');

  await page.emulateMedia({ colorScheme: "light" });
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.themeMode))
    .toBe("light");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const durations = await page
    .getByTestId("playground-preview")
    .getByRole("button", { name: "Acción principal" })
    .evaluate((element) =>
      getComputedStyle(element)
        .transitionDuration.split(",")
        .map((value) => Number.parseFloat(value)),
    );
  expect(durations.every((value) => value <= 0.01)).toBe(true);
  expect(errors).toEqual([]);
});

test("explora, filtra, ordena, pagina y conecta tabla y mapa en datos", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/datos");

  await expect(page.locator("tbody tr")).toHaveCount(6);
  await expect(page.getByTestId("result-count")).toHaveText("14 resultados en total");
  await expect(page.getByTestId("summary-cards")).toContainText("3240 k€");

  const regionFilters = page.getByTestId("region-filters");
  await regionFilters.getByRole("button", { name: "Europa" }).click();
  await expect(page.getByTestId("result-count")).toHaveText("4 resultados con los filtros activos");
  await expect(page.locator("tbody tr")).toHaveCount(4);
  await expect(page.getByText(/Región seleccionada:/)).toHaveText("Región seleccionada: Europa");

  const map = page.getByTestId("world-map");
  // Los marcadores son trazos SVG de longitud cero: se pintan con stroke-linecap="round"
  // y no tienen caja delimitadora clicable para Playwright. Se envía el click al marcador;
  // los botones de región de la tarjeta de filtros son la alternativa de teclado.
  await map.getByRole("button", { name: "Latinoamérica" }).dispatchEvent("click");
  await expect(page.getByTestId("result-count")).toHaveText("3 resultados con los filtros activos");
  await expect(page.locator("tbody tr")).toHaveCount(3);
  await expect(page.getByText(/Región seleccionada:/)).toHaveText(
    "Región seleccionada: Latinoamérica",
  );

  await page.getByRole("button", { name: "Limpiar filtros" }).click();
  await expect(page.getByTestId("result-count")).toHaveText("14 resultados en total");

  const search = page.getByLabel("Buscar proyecto o equipo");
  await search.fill("atlas");
  await expect(page.getByTestId("result-count")).toHaveText("1 resultado con los filtros activos");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(page.locator("tbody tr").first()).toContainText("Atlas Design System");

  await search.fill("zzzz");
  await expect(page.getByTestId("empty-state")).toBeVisible();
  await page.getByTestId("empty-state").getByRole("button", { name: "Limpiar filtros" }).click();
  await expect(page.getByTestId("result-count")).toHaveText("14 resultados en total");

  await page.getByRole("button", { name: /Filtrar por estado/ }).click();
  await page.getByRole("option", { name: "En pausa" }).click();
  await expect(page.getByTestId("result-count")).toHaveText("3 resultados con los filtros activos");
  await expect(page.locator("tbody tr")).toHaveCount(3);
  await page.getByRole("button", { name: "Limpiar filtros" }).click();

  const pagination = page.getByRole("navigation", { name: "Paginación de proyectos" });
  await pagination.getByRole("button", { name: "Go to next page" }).click();
  await expect(page.getByText("Página 2 de 3")).toBeVisible();
  await expect(page.locator("tbody tr").first()).toContainText("Faro Observabilidad");
  await pagination.getByRole("button", { name: "Go to page 3" }).click();
  await expect(page.getByText("Página 3 de 3")).toBeVisible();
  await expect(page.locator("tbody tr")).toHaveCount(2);

  const projectHeader = page.getByRole("columnheader").first();
  await projectHeader.getByRole("button").click();
  await expect(page.locator("tbody tr").first()).toContainText("Marea Logística");
  await projectHeader.getByRole("button").click();
  await expect(page.locator("tbody tr").first()).toContainText("Atlas Design System");
  expect(errors).toEqual([]);
});

test("no hay overflow horizontal a 375 px en ninguna ruta", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  const hasHorizontalOverflow = (page: Page) =>
    page.evaluate(() => {
      const root = document.querySelector<HTMLElement>(".app-shell")?.parentElement;
      return (
        document.documentElement.scrollWidth > window.innerWidth ||
        (root ? root.scrollWidth > root.clientWidth : false)
      );
    });

  for (const route of ROUTES) {
    await page.goto(route.path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await hasHorizontalOverflow(page), `overflow horizontal en ${route.path}`).toBe(false);
  }

  await page.goto("/datos");
  await expect(page.locator("tbody tr")).toHaveCount(6);
  expect(await hasHorizontalOverflow(page)).toBe(false);
});

test("muestra la página 404 personalizada", async ({ page }) => {
  const response = await page.goto("/ruta-que-no-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta página no existe");
});
