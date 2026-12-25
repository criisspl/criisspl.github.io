import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the home page shows prerendered", async ({ page }) => {
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeVisible();
  });
});

test("mounting over the prerender raises no warnings and keeps the anchor", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") warnings.push(m.text());
  });
  page.on("pageerror", (e) => warnings.push(e.message));
  await page.goto("./#contact");
  await expect(page.getByRole("heading", { level: 2, name: "Contact" })).toBeInViewport();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  expect(warnings).toEqual([]);
});

test("the 404 is not prerendered as the home page", async ({ page }) => {
  await page.goto("x/y");
  await expect(page.getByRole("heading", { level: 1, name: "404" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toHaveCount(0);
});
