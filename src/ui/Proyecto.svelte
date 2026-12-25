<script lang="ts">
  import { hrefPublico } from "../lib/marcadores.ts";
  import { rutaDeProyecto } from "../lib/ruta.ts";
  import type { Proyecto } from "../lib/tipos.ts";
  import EnlaceExterno from "./EnlaceExterno.svelte";
  import Texto from "./Texto.svelte";

  interface Props {
    proyecto: Proyecto;
    /** Base del sitio (`/portfolio/`), para enlazar su página. */
    inicio: string;
  }

  const { proyecto, inicio }: Props = $props();
  const href = $derived(proyecto.enlace ? hrefPublico(proyecto.enlace) : null);
  const demo = $derived(proyecto.demo ? hrefPublico(proyecto.demo) : null);
</script>

<article class="tarjeta">
  <h3>{proyecto.nombre}</h3>
  <p>{proyecto.descripcion}</p>
  <ul class="etiquetas" aria-label="Technologies">
    <!-- Clave por índice: lista estática y una tecnología repetida haría fallar `each_key_duplicate`. -->
    {#each proyecto.tecnologias as tecnologia, i (i)}
      <li>{tecnologia}</li>
    {/each}
  </ul>
  <p class="enlace">
    {#if proyecto.caso}
      <a class="ver" href={rutaDeProyecto(proyecto.slug, inicio)}>Read the {proyecto.nombre} case study</a>
    {/if}
    {#if demo}
      <EnlaceExterno href={demo}>Try {proyecto.nombre} live</EnlaceExterno>
    {/if}
    {#if proyecto.apk}
      <a class="ver" href={`${inicio}${proyecto.apk}`} download
        >Download {proyecto.nombre} for Android (APK)</a
      >
    {/if}
    {#if href}
      <EnlaceExterno {href}>View {proyecto.nombre} on GitHub</EnlaceExterno>
    {:else if proyecto.enlace}
      <Texto texto={proyecto.enlace} />
    {/if}
  </p>
</article>

<style>
  .tarjeta {
    background: var(--panel);
    border: var(--grosor-borde) solid var(--borde);
    box-shadow: var(--sombra-pixel);
    padding: var(--espacio-6);
  }
  h3 {
    color: var(--texto);
    font-size: var(--titulo-3);
    margin-bottom: var(--espacio-2);
  }
  p {
    margin: 0;
    max-width: var(--ancho-lectura);
  }
  .enlace {
    display: flex;
    flex-wrap: wrap;
    gap: var(--espacio-2) var(--espacio-4);
  }
  .etiquetas {
    display: flex;
    flex-wrap: wrap;
    gap: var(--espacio-2);
    list-style: none;
    margin: var(--espacio-4) 0 var(--espacio-1);
    padding: 0;
  }
  .etiquetas li {
    border: var(--grosor-fino) solid var(--suave);
    color: var(--texto);
    font: 500 var(--texto-xs) / 1.5 var(--mono);
    padding: calc(var(--espacio-1) / 2) var(--espacio-2);
  }
</style>
