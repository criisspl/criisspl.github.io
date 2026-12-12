<script lang="ts">
  import { hrefPublico } from "../lib/marcadores.ts";
  import type { Proyecto } from "../lib/tipos.ts";
  import EnlaceExterno from "./EnlaceExterno.svelte";
  import Texto from "./Texto.svelte";

  interface Props {
    proyecto: Proyecto;
    /** Base del sitio (`/portfolio/`). */
    inicio: string;
  }

  const { proyecto, inicio }: Props = $props();
  const codigo = $derived(hrefPublico(proyecto.enlace));
  const demo = $derived(proyecto.demo ? hrefPublico(proyecto.demo) : null);
  const caso = $derived(proyecto.caso);
</script>

<a class="saltar" href="#contenido">Skip to content</a>

<div class="pagina">
  <nav aria-label="Breadcrumb">
    <a class="volver" href={`${inicio}#projects`}><span aria-hidden="true">&lt;&nbsp;</span>All projects</a>
  </nav>

  <main id="contenido" tabindex="-1">
    <header class="cabecera">
      <p class="marca">project</p>
      <h1>{proyecto.nombre}</h1>
      <p class="resumen">{proyecto.descripcion}</p>
      <p class="acciones">
        {#if demo}
          <EnlaceExterno href={demo}>Try the live demo</EnlaceExterno>
        {/if}
        {#if codigo}
          <EnlaceExterno href={codigo}>View the code on GitHub</EnlaceExterno>
        {:else}
          <Texto texto={proyecto.enlace} />
        {/if}
      </p>
    </header>

    {#if caso}
      {#if caso.captura}
        <figure class="captura">
          <img src={`${inicio}${caso.captura.src}`} alt={caso.captura.alt} loading="lazy" decoding="async" />
        </figure>
      {/if}

      <section aria-labelledby="t-problema">
        <h2 id="t-problema">The problem</h2>
        <p><Texto texto={caso.problema} /></p>
      </section>

      <section aria-labelledby="t-funciones">
        <h2 id="t-funciones">What it does</h2>
        <ul>
          <!-- Clave por índice: lista estática de textos. -->
          {#each caso.funciones as texto, i (i)}
            <li><Texto {texto} /></li>
          {/each}
        </ul>
      </section>

      <section aria-labelledby="t-decisiones">
        <h2 id="t-decisiones">Key decisions</h2>
        <ul>
          {#each caso.decisiones as texto, i (i)}
            <li><Texto {texto} /></li>
          {/each}
        </ul>
      </section>
    {/if}

    <section aria-labelledby="t-stack">
      <h2 id="t-stack">Stack</h2>
      <ul class="etiquetas" aria-label="Technologies">
        {#each proyecto.tecnologias as tecnologia, i (i)}
          <li>{tecnologia}</li>
        {/each}
      </ul>
    </section>
  </main>

  <footer>
    <a class="volver" href={`${inicio}#projects`}
      ><span aria-hidden="true">&lt;&nbsp;</span>Back to all projects</a
    >
  </footer>
</div>

<style>
  .saltar {
    position: absolute;
    left: var(--espacio-2);
    top: calc(var(--espacio-16) * -1);
    background: var(--acento);
    color: var(--fondo);
    font-weight: 600;
    padding: var(--espacio-3) var(--espacio-4);
    z-index: 10;
  }
  .saltar:focus {
    top: var(--espacio-2);
  }
  main:focus-visible {
    outline: none;
  }
  .pagina {
    margin: 0 auto;
    max-width: var(--ancho-max);
    padding: var(--espacio-8) var(--espacio-6) var(--espacio-12);
  }
  .volver {
    align-items: center;
    color: var(--texto);
    display: inline-flex;
    font: 500 var(--texto-sm) var(--mono);
    min-height: var(--toque-min);
    text-decoration: none;
  }
  .volver:hover {
    color: var(--acento);
  }
  .cabecera {
    padding: var(--espacio-8) 0 var(--espacio-8);
  }
  .marca {
    color: var(--acento);
    font: 700 var(--texto-sm) / 1.4 var(--mono);
    margin: 0 0 var(--espacio-2);
  }
  h1 {
    color: var(--texto);
    font-size: var(--titulo-1);
    margin-bottom: var(--espacio-4);
    overflow-wrap: anywhere;
  }
  .resumen {
    font-size: var(--texto-lg);
  }
  p,
  ul {
    max-width: var(--ancho-lectura);
  }
  .acciones {
    display: flex;
    flex-wrap: wrap;
    gap: var(--espacio-2) var(--espacio-6);
    margin: var(--espacio-6) 0 0;
  }
  .captura {
    border: var(--grosor-borde) solid var(--borde);
    box-shadow: var(--sombra-pixel);
    margin: 0 0 var(--espacio-12);
    max-width: 24rem;
  }
  .captura img {
    display: block;
    height: auto;
    width: 100%;
  }
  section {
    padding-bottom: var(--espacio-8);
  }
  h2 {
    color: var(--texto);
    font-size: var(--titulo-3);
    margin-bottom: var(--espacio-3);
  }
  section li + li {
    margin-top: var(--espacio-2);
  }
  .etiquetas {
    display: flex;
    flex-wrap: wrap;
    gap: var(--espacio-2);
    list-style: none;
    padding: 0;
  }
  .etiquetas li {
    border: var(--grosor-fino) solid var(--suave);
    color: var(--texto);
    font: 500 var(--texto-xs) / 1.5 var(--mono);
    margin: 0;
    padding: calc(var(--espacio-1) / 2) var(--espacio-2);
  }
  .etiquetas li + li {
    margin-top: 0;
  }
  footer {
    border-top: var(--grosor-borde) solid var(--borde);
    padding-top: var(--espacio-6);
  }
</style>
