import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import NoEncontrada from "../src/ui/NoEncontrada.svelte";
import PaginaProyecto from "../src/ui/PaginaProyecto.svelte";
import Proyecto from "../src/ui/Proyecto.svelte";
import type { CasoDeEstudio, Proyecto as DatosProyecto } from "../src/lib/tipos.ts";

const inicio = "/portfolio/";
const caso: CasoDeEstudio = {
  problema: "Un problema",
  funciones: ["Hace A", "Hace B"],
  decisiones: ["Decidí C"],
  captura: { src: "proyectos/demo.png", alt: "Pantalla de Demo" }
};
const proyecto: DatosProyecto = {
  slug: "demo",
  nombre: "Demo",
  descripcion: "Una demo",
  tecnologias: ["Svelte", "TypeScript"],
  enlace: "https://ejemplo.dev"
};

describe("Proyecto.svelte", () => {
  it("muestra nombre, descripción y tecnologías", () => {
    const { body } = render(Proyecto, { props: { proyecto, inicio } });
    expect(body).toContain("Demo");
    expect(body).toContain("Una demo");
    expect(body).toContain("<li");
    expect(body).toContain('aria-label="Technologies"');
    expect(body).toContain("TypeScript");
  });

  it("enlaza solo cuando hay una URL https real", () => {
    const enlazado = render(Proyecto, { props: { proyecto, inicio } }).body;
    expect(enlazado).toContain('href="https://ejemplo.dev"');
    expect(enlazado).toContain('target="_blank"');
    expect(enlazado).toContain('rel="noopener noreferrer"');
    expect(enlazado).toContain("View Demo on GitHub");
    const pendiente = render(Proyecto, {
      props: { proyecto: { ...proyecto, enlace: "TODO: enlace" }, inicio }
    }).body;
    expect(pendiente).not.toContain("<a ");
    expect(pendiente).toContain("data-marcador");
  });

  it("enlaza la demo en vivo cuando la hay, antes que GitHub", () => {
    const { body } = render(Proyecto, {
      props: { proyecto: { ...proyecto, demo: "https://demo.ejemplo.dev" }, inicio }
    });
    expect(body).toContain('href="https://demo.ejemplo.dev"');
    expect(body).toContain("Try Demo live");
    expect(body.indexOf("demo.ejemplo.dev")).toBeLessThan(body.indexOf('href="https://ejemplo.dev"'));
  });

  it.each([undefined, "http://demo.ejemplo.dev", "TODO: demo"])("no enlaza la demo si es %s", (demo) => {
    const { body } = render(Proyecto, { props: { proyecto: { ...proyecto, demo }, inicio } });
    expect(body).not.toContain("Try Demo live");
  });

  it("enlaza a su caso de estudio solo si lo tiene", () => {
    const conCaso = render(Proyecto, { props: { proyecto: { ...proyecto, caso }, inicio } }).body;
    expect(conCaso).toContain('href="/portfolio/projects/demo/"');
    expect(conCaso).toContain("Read the Demo case study");
    expect(render(Proyecto, { props: { proyecto, inicio } }).body).not.toContain("/projects/");
  });

  it("con APK y sin repo ofrece solo la descarga", () => {
    const { body } = render(Proyecto, {
      props: { proyecto: { ...proyecto, enlace: undefined, apk: "apk/demo.apk" }, inicio }
    });
    expect(body).toContain('href="/portfolio/apk/demo.apk" download');
    expect(body).not.toContain("on GitHub");
    expect(body).not.toContain("data-marcador");
  });

  it("no enlaza un javascript:", () => {
    const { body } = render(Proyecto, {
      props: { proyecto: { ...proyecto, enlace: "javascript:alert(1)" }, inicio }
    });
    expect(body).not.toContain("href=");
  });

  it("escapa HTML del contenido", () => {
    const { body } = render(Proyecto, {
      props: { proyecto: { ...proyecto, descripcion: "<img src=x>" }, inicio }
    });
    expect(body).not.toContain("<img");
  });
});

describe("PaginaProyecto.svelte", () => {
  const completo = { ...proyecto, demo: "https://demo.ejemplo.dev", caso };

  it("tiene un h1, las secciones del caso y vuelve a los proyectos", () => {
    const { body } = render(PaginaProyecto, { props: { proyecto: completo, inicio } });
    expect(body.match(/<h1/g)).toHaveLength(1);
    for (const titulo of ["The problem", "What it does", "Key decisions", "Stack"])
      expect(body).toContain(titulo);
    for (const texto of ["Un problema", "Hace A", "Hace B", "Decidí C", "TypeScript"])
      expect(body).toContain(texto);
    expect(body).toContain('href="/portfolio/#projects"');
  });

  it("enlaza la demo y el código, y muestra la captura", () => {
    const { body } = render(PaginaProyecto, { props: { proyecto: completo, inicio } });
    expect(body).toContain('href="https://demo.ejemplo.dev"');
    expect(body).toContain('href="https://ejemplo.dev"');
    expect(body).toContain('src="/portfolio/proyectos/demo.png"');
    expect(body).toContain('alt="Pantalla de Demo"');
  });

  it("ofrece la APK y muestra el código, escapado, sin enlazar al repo", () => {
    const codigo = [{ titulo: "Uno", explicacion: "Qué hace", fichero: "src/a.ts", codigo: "a < b" }];
    const { body } = render(PaginaProyecto, {
      props: {
        proyecto: { ...completo, enlace: undefined, apk: "apk/demo.apk", caso: { ...caso, codigo } },
        inicio
      }
    });
    expect(body).toContain('href="/portfolio/apk/demo.apk" download');
    expect(body).toContain("Code highlights");
    expect(body).toContain("a &lt; b");
    expect(body).not.toContain("on GitHub");
  });

  it("sin demo ni captura no deja huecos", () => {
    const { body } = render(PaginaProyecto, {
      props: { proyecto: { ...proyecto, caso: { ...caso, captura: undefined } }, inicio }
    });
    expect(body).not.toContain("<img");
    expect(body).not.toContain("live demo");
  });
});

describe("NoEncontrada.svelte", () => {
  it("tiene un h1 y enlaza a inicio", () => {
    const { body } = render(NoEncontrada, { props: { inicio: "/portfolio/" } });
    expect(body).toContain("<h1");
    expect(body).toContain('href="/portfolio/"');
  });
});
