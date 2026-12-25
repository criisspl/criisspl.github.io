import { expect, test } from "@playwright/test";

test.describe("layout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("navigation fits in one row on mobile and is a column on desktop", async ({ page }, info) => {
    const links = page.getByRole("navigation", { name: "Main" }).getByRole("link");
    const tops = await links.evaluateAll((els) =>
      els.map((el) => Math.round(el.getBoundingClientRect().top))
    );
    expect(new Set(tops).size).toBe(info.project.name === "mobile" ? 1 : tops.length);
  });

  test("has no horizontal overflow", async ({ page }) => {
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflows).toBe(false);
  });
});
