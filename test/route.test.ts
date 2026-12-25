import { describe, expect, it } from "vitest";
import { isHome, slugFromPath } from "../src/lib/route.ts";

describe("isHome", () => {
  it("recognizes the base and its index.html", () => {
    expect(isHome("/portfolio/", "/portfolio/")).toBe(true);
    expect(isHome("/portfolio/index.html", "/portfolio/")).toBe(true);
  });

  it("rejects any other path", () => {
    expect(isHome("/portfolio/a/b", "/portfolio/")).toBe(false);
    expect(isHome("/other", "/portfolio/")).toBe(false);
  });
});

describe("slugFromPath", () => {
  it.each([
    "/portfolio/projects/showroom/",
    "/portfolio/projects/showroom",
    "/portfolio/projects/showroom/index.html"
  ])("gets the slug from %s", (path) => {
    expect(slugFromPath(path, "/portfolio/")).toBe("showroom");
  });

  it.each([
    "/portfolio/",
    "/portfolio/projects/",
    "/portfolio/projects/a/b",
    "/other/projects/showroom/",
    "/portfolio/x/y"
  ])("finds no slug in %s", (path) => {
    expect(slugFromPath(path, "/portfolio/")).toBeNull();
  });
});
