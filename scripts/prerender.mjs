// Uses Svelte's server render to prerender the home page (dist/index.html) and the page of each project with a
// case study (dist/projects/<slug>/index.html): they look the same without JS and the client mounts on top.
// Doesn't touch dist/404.html (copied earlier, with the empty container).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const EMPTY_ROOT = '<div id="app"></div>';
const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error"
});

try {
  // `render` is loaded by the same server as the components: two copies of Svelte (one in dev, one in node) fail.
  const { render } = await server.ssrLoadModule("svelte/server");
  const { default: App } = await server.ssrLoadModule("/src/App.svelte");
  const { default: ProjectPage } = await server.ssrLoadModule("/src/ui/ProjectPage.svelte");
  const { content } = await server.ssrLoadModule("/src/data/content.ts");
  const { descriptionOf, escapeHtml, titleOf, projectTitle } =
    await server.ssrLoadModule("/src/lib/metadata.ts");
  const base = server.config.base;

  const template = await readFile("dist/index.html", "utf8");
  if (!template.includes(EMPTY_ROOT)) throw new Error(`dist/index.html does not contain ${EMPTY_ROOT}`);
  const withBody = (html, body) => html.replace(EMPTY_ROOT, `<div id="app">${body}</div>`);

  await writeFile("dist/index.html", withBody(template, render(App).body));
  console.log("dist/index.html prerendered");

  // Own title and description on each page (also the Open Graph ones, which LinkedIn uses when sharing).
  const title = escapeHtml(titleOf(content));
  const description = escapeHtml(descriptionOf(content));
  for (const project of content.projects.filter((p) => p.caseStudy)) {
    const html = withBody(template, render(ProjectPage, { props: { project, home: base } }).body)
      .replaceAll(title, escapeHtml(projectTitle(project, content)))
      .replaceAll(description, escapeHtml(project.description));
    const folder = `dist/projects/${project.slug}`;
    await mkdir(folder, { recursive: true });
    await writeFile(`${folder}/index.html`, html);
    console.log(`${folder}/index.html prerendered`);
  }

  // The site used to live at /portfolio/: its old links redirect to the root (the script keeps the #anchor).
  if (base !== "/") throw new Error('The /portfolio/ redirects only work with base "/"');
  const paths = ["", ...content.projects.filter((p) => p.caseStudy).map((p) => `projects/${p.slug}/`)];
  for (const path of paths) {
    const target = `${base}${path}`;
    await mkdir(`dist/portfolio/${path}`, { recursive: true });
    await writeFile(
      `dist/portfolio/${path}index.html`,
      `<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Moved</title><link rel="canonical" href="${target}"><script>location.replace("${target}" + location.hash)</script><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">This page has moved</a></body></html>\n`
    );
  }
} finally {
  await server.close();
}
