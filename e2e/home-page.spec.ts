import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("has the three sections with their headings", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const name of ["About me", "Projects", "Contact"]) {
      await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
    }
  });

  test("page skeleton (independent of personal data)", async ({ page }) => {
    await expect(page.locator("body")).toMatchAriaSnapshot(`
      - link "Skip to content"
      - banner:
        - navigation "Main":
          - list:
            - listitem:
              - link "About me"
            - listitem:
              - link "Projects"
            - listitem:
              - link "Contact"
      - main:
        - region /.+/:
          - heading /.+/ [level=1]
          - paragraph
        - region "About me":
          - heading "About me" [level=2]
          - paragraph
        - region "Projects":
          - heading "Projects" [level=2]
          - article:
            - heading "Showroom" [level=3]
            - paragraph
            - list "Technologies"
            - paragraph
        - region "Contact":
          - heading "Contact" [level=2]
          - list:
            - listitem: /.+/
      - contentinfo
    `);
  });

  test("claude-config is the first project", async ({ page }) => {
    const projects = page.getByRole("article");
    await expect(projects.first().getByRole("heading", { name: "claude-config" })).toBeVisible();
  });

  test("navigation goes to each section", async ({ page }) => {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByRole("heading", { level: 2, name: "Contact", exact: true })).toBeInViewport();
  });

  test("loads no assets from other origins", async ({ page }) => {
    const external: string[] = [];
    page.on("request", (r) => {
      if (!r.url().startsWith("http://localhost:4173")) external.push(r.url());
    });
    await page.reload();
    expect(external).toEqual([]);
  });
});
