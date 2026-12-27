<script lang="ts">
  import { publicHref } from "../lib/placeholders.ts";
  import { projectPath } from "../lib/route.ts";
  import type { Project } from "../lib/types.ts";
  import ExternalLink from "./ExternalLink.svelte";
  import PlaceholderText from "./PlaceholderText.svelte";

  interface Props {
    project: Project;
    /** Site base (`/`), to link to its page. */
    base: string;
  }

  const { project, base }: Props = $props();
  const href = $derived(project.repo ? publicHref(project.repo) : null);
  const demo = $derived(project.demo ? publicHref(project.demo) : null);
</script>

<!-- The hidden texts are template strings to keep their leading space: Svelte would trim it and glue both words. -->
<article class="card">
  <h3>{project.name}</h3>
  <p>{project.description}</p>
  <ul class="tags" aria-label="Technologies">
    <!-- Keyed by index: static list, and a repeated technology would trigger `each_key_duplicate`. -->
    {#each project.technologies as technology, i (i)}
      <li>{technology}</li>
    {/each}
  </ul>
  <p class="links">
    {#if project.caseStudy}
      <a class="content-link" href={projectPath(project.slug, base)}
        >Case study<span class="sr">{` of ${project.name}`}</span></a
      >
    {/if}
    {#if demo}
      <ExternalLink href={demo}>Live demo<span class="sr">{` of ${project.name}`}</span></ExternalLink>
    {/if}
    {#if project.apk}
      <a class="content-link" href={`${base}${project.apk}`} download
        >Android APK<span class="sr">{` for ${project.name}`}</span></a
      >
    {/if}
    {#if href}
      <ExternalLink {href}>Code<span class="sr">{` for ${project.name}, on GitHub`}</span></ExternalLink>
    {:else if project.repo}
      <PlaceholderText text={project.repo} />
    {/if}
  </p>
</article>

<style>
  .card {
    background: var(--panel);
    border: var(--border-width) solid var(--color-border);
    box-shadow: var(--shadow-pixel);
    padding: var(--space-6);
  }
  h3 {
    color: var(--color-text);
    font-size: var(--title-3);
    margin-bottom: var(--space-2);
  }
  p {
    margin: 0;
    max-width: var(--width-reading);
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-4);
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    list-style: none;
    margin: var(--space-4) 0 var(--space-1);
    padding: 0;
  }
  .tags li {
    border: var(--border-thin) solid var(--muted);
    color: var(--color-text);
    font: 500 var(--text-xs) / 1.5 var(--mono);
    padding: calc(var(--space-1) / 2) var(--space-2);
  }
</style>
