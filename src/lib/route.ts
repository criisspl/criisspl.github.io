/** `true` if the path is the home page (the site base, with or without `index.html`). */
export function isHome(path: string, base: string): boolean {
  return path === base || path === `${base}index.html`;
}

/** Slug of a project page (`<base>projects/<slug>/`, with or without `/` or `index.html`), or `null`. */
export function slugFromPath(path: string, base: string): string | null {
  if (!path.startsWith(`${base}projects/`)) return null;
  const rest = path.slice(`${base}projects/`.length).replace(/\/(index\.html)?$/, "");
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(rest) ? rest : null;
}

/** Path of a project's page. */
export function projectPath(slug: string, base: string): string {
  return `${base}projects/${slug}/`;
}
