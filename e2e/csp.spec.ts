import { expect, test } from "@playwright/test";

test("the CSP is in the build and the page works without violations", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("./");
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute(
    "content",
    /default-src 'self'.*script-src 'self'/
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const font = await page.evaluate(() => document.fonts.check('700 16px "JetBrains Mono"'));
  expect(font).toBe(true);
  expect(errors).toEqual([]);
});
