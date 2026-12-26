import { expect, test } from "@playwright/test";

// With an explicit index.html: `vite preview` does not serve the index of these folders; GitHub Pages does.
test("the Unveil demo starts and edits its sample scene", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(m.text());
  });
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("unveil/index.html");
  await expect(page.getByRole("heading", { level: 1, name: "Unveil" })).toBeVisible();
  await expect(page.getByText("Developing…")).toBeHidden({ timeout: 20_000 });
  await expect(page.locator("#message")).toContainText("Sample scene");
  expect(problems).toEqual([]);
});
