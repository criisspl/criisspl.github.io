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
  const codigo = $derived(proyecto.enlace ? hrefPublico(proyecto.enlace) : null);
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
        {#if proyecto.apk}
          <a class="ver" href={`${inicio}${proyecto.apk}`} download>Download for Android (APK)</a>
        {/if}
        {#if codigo}
          <EnlaceExterno href={codigo}>View the code on GitHub</EnlaceExterno>
        {:else if proyecto.enlace}
          <Texto texto={proyecto.enlace} />
        {/if}
      </p>
      {#if demo && proyecto.apk}
        <p class="nota">
          On Windows or Linux, open the live demo in Chrome or Edge and choose “Install” in the address bar.
        </p>
      {/if}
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

      {#if caso.codigo?.length}
        <section aria-labelledby="t-codigo">
          <h2 id="t-codigo">Code highlights</h2>
          <p>Real excerpts from the app. Names and comments are in Spanish.</p>
          {#each caso.codigo as fragmento, i (i)}
            <h3 id={`t-codigo-${i}`}>{fragmento.titulo}</h3>
            <p>{fragmento.explicacion}</p>
            <figure class="fragmento">
              <figcaption>{fragmento.fichero}</figcaption>
              <!-- Enfocable: con el teclado también se puede desplazar en horizontal. -->
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <pre tabindex="0" role="region" aria-labelledby={`t-codigo-${i}`}><code>{fragmento.codigo}</code
                ></pre>
            </figure>
          {/each}
        </section>
      {/if}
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
  .nota {
    color: var(--suave);
    font-size: var(--texto-sm);
    margin: var(--espacio-4) 0 0;
  }
  h3 {
    color: var(--texto);
    font-size: var(--texto-md);
    margin: var(--espacio-8) 0 var(--espacio-2);
  }
  .fragmento {
    background: var(--panel);
    border: var(--grosor-fino) solid var(--borde);
    margin: 0;
  }
  .fragmento figcaption {
    border-bottom: var(--grosor-fino) solid var(--borde);
    color: var(--suave);
    font: 500 var(--texto-xs) / 1.5 var(--mono);
    overflow-wrap: anywhere;
    padding: var(--espacio-2) var(--espacio-4);
  }
  pre {
    font: 500 var(--texto-xs) / 1.6 var(--mono);
    margin: 0;
    overflow-x: auto;
    padding: var(--espacio-4);
  }
  code {
    font: inherit;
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
