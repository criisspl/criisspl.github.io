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

  // La web vivía en /portfolio/: sus enlaces antiguos redirigen a la raíz (el script conserva el #ancla).
  if (base !== "/") throw new Error('Las redirecciones de /portfolio/ solo valen con base "/"');
  const rutas = ["", ...contenido.proyectos.filter((p) => p.caso).map((p) => `projects/${p.slug}/`)];
  for (const ruta of rutas) {
    const destino = `${base}${ruta}`;
    await mkdir(`dist/portfolio/${ruta}`, { recursive: true });
    await writeFile(
      `dist/portfolio/${ruta}index.html`,
      `<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Moved</title><link rel="canonical" href="${destino}"><script>location.replace("${destino}" + location.hash)</script><meta http-equiv="refresh" content="0; url=${destino}"></head><body><a href="${destino}">This page has moved</a></body></html>\n`
    );
  }
} finally {
  await servidor.close();
}
