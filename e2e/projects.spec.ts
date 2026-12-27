import { expect, test } from "@playwright/test";
import { content } from "../src/data/content.ts";

test.describe("project page", () => {
  test("is reached from its card on the home page", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("link", { name: "Case study of Showroom" }).click();
    await expect(page).toHaveURL(/\/projects\/showroom\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "Showroom" })).toBeVisible();
    await expect(page).toHaveTitle(/^Showroom/);
  });

  test("has the case study, demo, code and APK, and goes back to the projects", async ({ page }) => {
    await page.goto("projects/showroom/");
    for (const title of ["The problem", "What it does", "Key decisions", "Code highlights", "Stack"]) {
      await expect(page.getByRole("heading", { level: 2, name: title })).toBeVisible();
    }
    await expect(page.getByRole("link", { name: /Try the live demo/ })).toHaveAttribute(
      "href",
      /^https:\/\//
    );
    const apk = page.getByRole("link", { name: "Download for Android (APK)" });
    const response = await page.request.get(await apk.evaluate((a: HTMLAnchorElement) => a.href));
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 2).toString()).toBe("PK");
    await page
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: "All projects" })
      .click();
    await expect(page).toHaveURL(/\/#projects$/);
    await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeInViewport();
  });

  test("loads its screenshot without errors or assets from other origins", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error" || m.type() === "warning") problems.push(m.text());
    });
    page.on("request", (r) => {
      if (!r.url().startsWith("http://localhost:4173")) problems.push(r.url());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
    });
    await page.goto("projects/finance-tracker/");
    const screenshot = page.getByRole("img", { name: /Finance tracker/ });
    await screenshot.scrollIntoViewIfNeeded();
    await expect(screenshot).toBeVisible();
    expect(await screenshot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(problems).toEqual([]);
  });

  for (const { slug } of content.projects.filter((p) => p.caseStudy?.screenshot)) {
    test(`the ${slug} screenshot declares its real size, so the page does not jump`, async ({ page }) => {
      await page.goto(`projects/${slug}/`);
      const screenshot = page.locator("figure img");
      await screenshot.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          screenshot.evaluate(
            (img: HTMLImageElement) =>
              img.naturalWidth > 0 &&
              Number(img.getAttribute("width")) === img.naturalWidth &&
              Number(img.getAttribute("height")) === img.naturalHeight
          )
        )
        .toBe(true);
    });
  }

  // With an explicit index.html: `vite preview` does not serve the index of these folders; GitHub Pages does.
  for (const [oldPath, newPath] of [
    ["portfolio/index.html#projects", "/#projects"],
    ["portfolio/projects/showroom/index.html", "/projects/showroom/"]
  ] as const) {
    test(`the old link ${oldPath} redirects to ${newPath}`, async ({ page }) => {
      await page.goto(oldPath);
      await expect(page).toHaveURL(`http://localhost:4173${newPath}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }

  test("a slug that does not exist shows the 404", async ({ page }) => {
    await page.goto("projects/does-not-exist/");
    await expect(page.getByRole("heading", { level: 1, name: "404" })).toBeVisible();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the project page shows prerendered", async ({ page }) => {
    await page.goto("projects/job-offer-finder/");
    await expect(page.getByRole("heading", { level: 1, name: "Job offer finder" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Key decisions" })).toBeVisible();
    await expect(page).toHaveTitle(/^Job offer finder/);
  });
});
