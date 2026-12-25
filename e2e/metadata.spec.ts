import { expect, test } from "@playwright/test";

test("the head has metadata, a local favicon and no 404 errors", async ({ page }) => {
  const failed: string[] = [];
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
  });
  await page.goto("./");
  await expect(page).toHaveTitle(/Portfolio/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#14102b");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "en_US");
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.svg");
  await page.waitForLoadState("networkidle");
  expect(failed).toEqual([]);
});
