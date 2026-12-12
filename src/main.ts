import { mount } from "svelte";
import "./ds/estilos.css";
import App from "./App.svelte";
import { contenido } from "./data/contenido.ts";
import { tituloDeProyecto } from "./lib/metadatos.ts";
import { esPortada, slugDeRuta } from "./lib/ruta.ts";
import NoEncontrada from "./ui/NoEncontrada.svelte";
import PaginaProyecto from "./ui/PaginaProyecto.svelte";

const base = import.meta.env.BASE_URL;
const destino = document.getElementById("app");
if (!destino) throw new Error("Falta el elemento #app en index.html");

// Cada página de proyecto se prerenderiza en projects/<slug>/; GitHub Pages sirve 404.html (copia de
// index.html) en rutas desconocidas.
if (esPortada(location.pathname, base)) {
  // El build deja la portada prerenderizada (útil sin JS). Se sustituye por la versión viva: `hydrate`
  // da `hydration_mismatch` en el build de producción (no en dev), así que se monta de cero.
  destino.replaceChildren();
  mount(App, { target: destino });
} else {
  const slug = slugDeRuta(location.pathname, base);
  const proyecto = contenido.proyectos.find((p) => p.slug === slug && p.caso);
  destino.replaceChildren(); // prerenderizada (página del proyecto) o, en el 404, la portada
  if (proyecto) {
    document.title = tituloDeProyecto(proyecto, contenido);
    mount(PaginaProyecto, { target: destino, props: { proyecto, inicio: base } });
  } else {
    document.title = "Page not found";
    mount(NoEncontrada, { target: destino, props: { inicio: base } });
  }
}
