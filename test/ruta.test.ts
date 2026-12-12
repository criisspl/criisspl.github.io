import { describe, expect, it } from "vitest";
import { esPortada, slugDeRuta } from "../src/lib/ruta.ts";

describe("esPortada", () => {
  it("reconoce la base y su index.html", () => {
    expect(esPortada("/portfolio/", "/portfolio/")).toBe(true);
    expect(esPortada("/portfolio/index.html", "/portfolio/")).toBe(true);
  });

  it("rechaza cualquier otra ruta", () => {
    expect(esPortada("/portfolio/a/b", "/portfolio/")).toBe(false);
    expect(esPortada("/otra", "/portfolio/")).toBe(false);
  });
});

describe("slugDeRuta", () => {
  it.each([
    "/portfolio/projects/showroom/",
    "/portfolio/projects/showroom",
    "/portfolio/projects/showroom/index.html"
  ])("saca el slug de %s", (ruta) => {
    expect(slugDeRuta(ruta, "/portfolio/")).toBe("showroom");
  });

  it.each([
    "/portfolio/",
    "/portfolio/projects/",
    "/portfolio/projects/a/b",
    "/otra/projects/showroom/",
    "/portfolio/x/y"
  ])("no hay slug en %s", (ruta) => {
    expect(slugDeRuta(ruta, "/portfolio/")).toBeNull();
  });
});
