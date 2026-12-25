import { expect, test } from "@playwright/test";

test("an unknown nested path shows the 404 and loads its assets", async ({ page }) => {
  const failed: string[] = [];
  page.on("requestfailed", (r) => failed.push(r.url()));
  page.on("response", (r) => {
    if (r.status() >= 400 && !r.url().endsWith("/favicon.ico")) failed.push(`${r.status()} ${r.url()}`);
  });
  await page.goto("a/b");
  await expect(page.getByRole("heading", { level: 1, name: "404" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  await expect(page).toHaveTitle("Page not found");
  expect(failed.filter((f) => !f.startsWith("404 http://localhost:4173/a/b"))).toEqual([]);
});
