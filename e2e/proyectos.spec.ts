import { expect, test } from "@playwright/test";

test.describe("página de un proyecto", () => {
  test("se llega desde su tarjeta en la portada", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("link", { name: "Read the Showroom case study" }).click();
    await expect(page).toHaveURL(/\/projects\/showroom\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "Showroom" })).toBeVisible();
    await expect(page).toHaveTitle(/^Showroom/);
  });

  test("tiene el caso de estudio, la demo, el código, la APK y vuelve a los proyectos", async ({ page }) => {
    await page.goto("projects/showroom/");
    for (const titulo of ["The problem", "What it does", "Key decisions", "Code highlights", "Stack"]) {
      await expect(page.getByRole("heading", { level: 2, name: titulo })).toBeVisible();
    }
    await expect(page.getByRole("link", { name: /Try the live demo/ })).toHaveAttribute(
      "href",
      /^https:\/\//
    );
    const apk = page.getByRole("link", { name: "Download for Android (APK)" });
    const respuesta = await page.request.get(await apk.evaluate((a: HTMLAnchorElement) => a.href));
    expect(respuesta.ok()).toBe(true);
    expect((await respuesta.body()).subarray(0, 2).toString()).toBe("PK");
    await page
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: "All projects" })
      .click();
    await expect(page).toHaveURL(/\/#projects$/);
    await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeInViewport();
  });

  test("carga su captura sin errores ni recursos de otros orígenes", async ({ page }) => {
    const problemas: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error" || m.type() === "warning") problemas.push(m.text());
    });
    page.on("request", (r) => {
      if (!r.url().startsWith("http://localhost:4173")) problemas.push(r.url());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) problemas.push(`${r.status()} ${r.url()}`);
    });
    await page.goto("projects/finance-tracker/");
    const captura = page.getByRole("img", { name: /Finance tracker/ });
    await captura.scrollIntoViewIfNeeded();
    await expect(captura).toBeVisible();
    expect(await captura.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(problemas).toEqual([]);
  });

  // Con index.html explícito: `vite preview` no sirve el índice de estas carpetas; GitHub Pages sí.
  for (const [antigua, nueva] of [
    ["portfolio/index.html#projects", "/#projects"],
    ["portfolio/projects/showroom/index.html", "/projects/showroom/"]
  ] as const) {
    test(`el enlace antiguo ${antigua} redirige a ${nueva}`, async ({ page }) => {
      await page.goto(antigua);
      await expect(page).toHaveURL(`http://localhost:4173${nueva}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }

  test("un slug que no existe muestra el 404", async ({ page }) => {
    await page.goto("projects/no-existe/");
    await expect(page.getByRole("heading", { level: 1, name: "404" })).toBeVisible();
  });
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("la página del proyecto se ve prerenderizada", async ({ page }) => {
    await page.goto("projects/job-offer-finder/");
    await expect(page.getByRole("heading", { level: 1, name: "Job offer finder" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Key decisions" })).toBeVisible();
    await expect(page).toHaveTitle(/^Job offer finder/);
  });
});
