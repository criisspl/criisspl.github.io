/** `true` si la ruta es la portada (la base del sitio, con o sin `index.html`). */
export function esPortada(ruta: string, base: string): boolean {
  return ruta === base || ruta === `${base}index.html`;
}

/** Slug de una página de proyecto (`<base>projects/<slug>/`, con o sin `/` o `index.html`), o `null`. */
export function slugDeRuta(ruta: string, base: string): string | null {
  if (!ruta.startsWith(`${base}projects/`)) return null;
  const resto = ruta.slice(`${base}projects/`.length).replace(/\/(index\.html)?$/, "");
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(resto) ? resto : null;
}

/** Ruta de la página de un proyecto. */
export function rutaDeProyecto(slug: string, base: string): string {
  return `${base}projects/${slug}/`;
}
