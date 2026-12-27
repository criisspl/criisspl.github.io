<script lang="ts">
  import { publicHref } from "../lib/placeholders.ts";
  import type { Project } from "../lib/types.ts";
  import ExternalLink from "./ExternalLink.svelte";
  import PlaceholderText from "./PlaceholderText.svelte";

  interface Props {
    project: Project;
    /** Site base (`/`). */
    base: string;
  }

  const { project, base }: Props = $props();
  const repoHref = $derived(project.repo ? publicHref(project.repo) : null);
  const demo = $derived(project.demo ? publicHref(project.demo) : null);
  const caseStudy = $derived(project.caseStudy);
</script>

<a class="skip" href="#content">Skip to content</a>

<div class="page">
  <nav aria-label="Breadcrumb">
    <a class="back" href={`${base}#projects`}><span aria-hidden="true">&lt;&nbsp;</span>All projects</a>
  </nav>

  <main id="content" tabindex="-1">
    <header class="page-header">
      <p class="brand">project</p>
      <h1>{project.name}</h1>
      <p class="summary">{project.description}</p>
      <p class="actions">
        {#if demo}
          <ExternalLink href={demo}>Try the live demo</ExternalLink>
        {/if}
        {#if project.apk}
          <a class="content-link" href={`${base}${project.apk}`} download>Download for Android (APK)</a>
        {/if}
        {#if repoHref}
          <ExternalLink href={repoHref}>View the code on GitHub</ExternalLink>
        {:else if project.repo}
          <PlaceholderText text={project.repo} />
        {/if}
      </p>
      {#if demo && project.apk}
        <p class="note">
          On Windows or Linux, open the live demo in Chrome or Edge and choose “Install” in the address bar.
        </p>
      {/if}
    </header>

    {#if caseStudy}
      {#if caseStudy.screenshot}
        <figure class="screenshot">
          <img
            src={`${base}${caseStudy.screenshot.src}`}
            alt={caseStudy.screenshot.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>
      {/if}

      <section aria-labelledby="t-problem">
        <h2 id="t-problem">The problem</h2>
        <p><PlaceholderText text={caseStudy.problem} /></p>
      </section>

      <section aria-labelledby="t-features">
        <h2 id="t-features">What it does</h2>
        <ul>
          <!-- Keyed by index: static list of texts. -->
          {#each caseStudy.features as text, i (i)}
            <li><PlaceholderText {text} /></li>
          {/each}
        </ul>
      </section>

      <section aria-labelledby="t-decisions">
        <h2 id="t-decisions">Key decisions</h2>
        <ul>
          {#each caseStudy.decisions as text, i (i)}
            <li><PlaceholderText {text} /></li>
          {/each}
        </ul>
      </section>

      {#if caseStudy.code?.length}
        <section aria-labelledby="t-code">
          <h2 id="t-code">Code highlights</h2>
          <p>
            Real excerpts from the project.{#if caseStudy.codeNote}{` ${caseStudy.codeNote}`}{/if}
          </p>
          {#each caseStudy.code as snippet, i (i)}
            <h3 id={`t-code-${i}`}>{snippet.title}</h3>
            <p>{snippet.explanation}</p>
            <figure class="snippet">
              <figcaption>{snippet.file}</figcaption>
              <!-- Focusable: it can also be scrolled horizontally with the keyboard. -->
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <pre tabindex="0" role="region" aria-labelledby={`t-code-${i}`}><code>{snippet.code}</code
                ></pre>
            </figure>
          {/each}
        </section>
      {/if}
    {/if}

    <section aria-labelledby="t-stack">
      <h2 id="t-stack">Stack</h2>
      <ul class="tags" aria-label="Technologies">
        {#each project.technologies as technology, i (i)}
          <li>{technology}</li>
        {/each}
      </ul>
    </section>
  </main>

  <footer>
    <a class="back" href={`${base}#projects`}
      ><span aria-hidden="true">&lt;&nbsp;</span>Back to all projects</a
    >
  </footer>
</div>

<style>
  .skip {
    position: absolute;
    left: var(--space-2);
    top: calc(var(--space-16) * -1);
    background: var(--accent);
    color: var(--bg);
    font-weight: 600;
    padding: var(--space-3) var(--space-4);
    z-index: 10;
  }
  .skip:focus {
    top: var(--space-2);
  }
  main:focus-visible {
    outline: none;
  }
  .page {
    margin: 0 auto;
    max-width: var(--width-max);
    padding: var(--space-8) var(--space-6) var(--space-12);
  }
  .back {
    align-items: center;
    color: var(--color-text);
    display: inline-flex;
    font: 500 var(--text-sm) var(--mono);
    min-height: var(--touch-min);
    text-decoration: none;
  }
  .back:hover {
    color: var(--accent);
  }
  .page-header {
    padding: var(--space-8) 0 var(--space-8);
  }
  .brand {
    color: var(--accent);
    font: 700 var(--text-sm) / 1.4 var(--mono);
    margin: 0 0 var(--space-2);
  }
  h1 {
    color: var(--color-text);
    font-size: var(--title-1);
    margin-bottom: var(--space-4);
    overflow-wrap: anywhere;
  }
  .summary {
    font-size: var(--text-lg);
  }
  p,
  ul {
    max-width: var(--width-reading);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-6);
    margin: var(--space-6) 0 0;
  }
  .note {
    color: var(--muted);
    font-size: var(--text-sm);
    margin: var(--space-4) 0 0;
  }
  h3 {
    color: var(--color-text);
    font-size: var(--text-md);
    margin: var(--space-8) 0 var(--space-2);
  }
  .snippet {
    background: var(--panel);
    border: var(--border-thin) solid var(--color-border);
    margin: 0;
  }
  .snippet figcaption {
    border-bottom: var(--border-thin) solid var(--color-border);
    color: var(--muted);
    font: 500 var(--text-xs) / 1.5 var(--mono);
    overflow-wrap: anywhere;
    padding: var(--space-2) var(--space-4);
  }
  pre {
    font: 500 var(--text-xs) / 1.6 var(--mono);
    margin: 0;
    overflow-x: auto;
    padding: var(--space-4);
  }
  code {
    font: inherit;
  }
  .screenshot {
    border: var(--border-width) solid var(--color-border);
    box-shadow: var(--shadow-pixel);
    margin: 0 0 var(--space-12);
    max-width: 24rem;
  }
  .screenshot img {
    display: block;
    height: auto;
    width: 100%;
  }
  section {
    padding-bottom: var(--space-8);
  }
  h2 {
    color: var(--color-text);
    font-size: var(--title-3);
    margin-bottom: var(--space-3);
  }
  section li + li {
    margin-top: var(--space-2);
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    list-style: none;
    padding: 0;
  }
  .tags li {
    border: var(--border-thin) solid var(--muted);
    color: var(--color-text);
    font: 500 var(--text-xs) / 1.5 var(--mono);
    margin: 0;
    padding: calc(var(--space-1) / 2) var(--space-2);
  }
  .tags li + li {
    margin-top: 0;
  }
  footer {
    border-top: var(--border-width) solid var(--color-border);
    padding-top: var(--space-6);
  }
</style>
