import { expect, test } from "@playwright/test";

test.describe("accessibility", () => {
  test("the skip link is the first focus, is visible and goes to #content", async ({ page }) => {
    await page.goto("./");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport({ ratio: 1 });
    const box = await skipLink.boundingBox();
    expect(box?.width).toBeGreaterThan(0);
    expect(box?.height).toBeGreaterThan(0);

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#content$/);
    await expect(page.locator("#content")).toBeInViewport();
    // <main tabindex="-1"> gets the focus: the next Tab continues from the content, not from the header.
    const focused = await page.evaluate(() => {
      const el = document.activeElement;
      return `${el?.tagName.toLowerCase()}#${el?.id}`;
    });
    expect(focused).toBe("main#content");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link").first()).not.toBeFocused();
  });

  test("prefers-reduced-motion: reduce turns off smooth scrolling, transitions and animations", async ({
    page
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./");
    const scroll = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    expect(scroll).toBe("auto");
    const animated = await page.evaluate(() =>
      [...document.querySelectorAll("*")]
        .filter((el) => {
          const c = getComputedStyle(el);
          const lasts = (v: string) => v.split(",").some((d) => parseFloat(d) > 0);
          return lasts(c.transitionDuration) || lasts(c.animationDuration) || c.animationName !== "none";
        })
        .map((el) => el.tagName.toLowerCase())
    );
    expect(animated).toEqual([]);
  });
});
