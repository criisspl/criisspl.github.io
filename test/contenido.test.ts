import { describe, expect, it } from "vitest";
import { contenido } from "../src/data/contenido.ts";
import { esMarcador, hrefPublico } from "../src/lib/marcadores.ts";

// Ficheros que hay en public/proyectos (sin @types/node: Vite resuelve el glob).
const enPublic = new Set(
  Object.keys(import.meta.glob("../public/proyectos/*", { query: "?url", eager: true })).map((f) =>
    f.replace("../public/", "")
  )
);

describe("contenido", () => {
  it("no repite tecnologías dentro de un proyecto", () => {
    for (const proyecto of contenido.proyectos) {
      expect(new Set(proyecto.tecnologias).size, proyecto.nombre).toBe(proyecto.tecnologias.length);
    }
  });

  it("no repite nombres de proyecto (clave del {#each})", () => {
    const nombres = contenido.proyectos.map((p) => p.nombre);
    expect(new Set(nombres).size).toBe(nombres.length);
  });

  it("cada slug es único y válido en una URL", () => {
    const slugs = contenido.proyectos.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("cada enlace y demo publicados son https válidos", () => {
    for (const p of contenido.proyectos) {
      for (const url of [p.enlace, p.demo]) {
        if (url === undefined || esMarcador(url)) continue;
        expect(hrefPublico(url), `${p.nombre}: ${url}`).not.toBeNull();
      }
    }
  });

  it("cada captura existe en public/ y tiene texto alternativo", () => {
    for (const p of contenido.proyectos) {
      if (!p.caso?.captura) continue;
      expect(enPublic.has(p.caso.captura.src), p.caso.captura.src).toBe(true);
      expect(p.caso.captura.alt.trim(), p.nombre).not.toBe("");
    }
  });

  it("cada APK enlazada existe en public/", () => {
    const apks = Object.keys(import.meta.glob("../public/apk/*", { query: "?url", eager: true }));
    for (const p of contenido.proyectos) {
      if (p.apk) expect(apks, p.nombre).toContain(`../public/${p.apk}`);
    }
  });

  it("no repite etiquetas de contacto (clave del {#each})", () => {
    const etiquetas = contenido.contactos.map((c) => c.etiqueta);
    expect(new Set(etiquetas).size).toBe(etiquetas.length);
  });
});
