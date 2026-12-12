// Prerenderiza con el render de servidor de Svelte la portada (dist/index.html) y la página de cada proyecto con
// caso de estudio (dist/projects/<slug>/index.html): sin JS se ven igual y el cliente las monta encima.
// No toca dist/404.html (se copia antes, con el contenedor vacío).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const VACIO = '<div id="app"></div>';
const servidor = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error"
});

try {
  // `render` se carga con el mismo servidor que los componentes: dos copias de Svelte (una en dev y otra en node) fallan.
  const { render } = await servidor.ssrLoadModule("svelte/server");
  const { default: App } = await servidor.ssrLoadModule("/src/App.svelte");
  const { default: PaginaProyecto } = await servidor.ssrLoadModule("/src/ui/PaginaProyecto.svelte");
  const { contenido } = await servidor.ssrLoadModule("/src/data/contenido.ts");
  const { descripcionDe, escaparHtml, tituloDe, tituloDeProyecto } =
    await servidor.ssrLoadModule("/src/lib/metadatos.ts");
  const base = servidor.config.base;

  const plantilla = await readFile("dist/index.html", "utf8");
  if (!plantilla.includes(VACIO)) throw new Error(`dist/index.html no contiene ${VACIO}`);
  const conCuerpo = (html, body) => html.replace(VACIO, `<div id="app">${body}</div>`);

  await writeFile("dist/index.html", conCuerpo(plantilla, render(App).body));
  console.log("dist/index.html prerenderizado");

  // Título y descripción propios en cada página (también los de Open Graph, que usa LinkedIn al compartir).
  const titulo = escaparHtml(tituloDe(contenido));
  const descripcion = escaparHtml(descripcionDe(contenido));
  for (const proyecto of contenido.proyectos.filter((p) => p.caso)) {
    const html = conCuerpo(plantilla, render(PaginaProyecto, { props: { proyecto, inicio: base } }).body)
      .replaceAll(titulo, escaparHtml(tituloDeProyecto(proyecto, contenido)))
      .replaceAll(descripcion, escaparHtml(proyecto.descripcion));
    const carpeta = `dist/projects/${proyecto.slug}`;
    await mkdir(carpeta, { recursive: true });
    await writeFile(`${carpeta}/index.html`, html);
    console.log(`${carpeta}/index.html prerenderizado`);
  }
} finally {
  await servidor.close();
}
