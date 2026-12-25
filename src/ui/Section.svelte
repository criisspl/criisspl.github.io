<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon, { type IconName } from "./Icon.svelte";

  interface Props {
    id: string;
    title: string;
    icon: IconName;
    divided?: boolean;
    children: Snippet;
  }

  const { id, title, icon, divided = false, children }: Props = $props();
</script>

<section {id} class:divided aria-labelledby={`t-${id}`}>
  <h2 id={`t-${id}`}><Icon name={icon} />{title}</h2>
  {@render children()}
</section>

<style>
  section {
    padding-bottom: var(--space-14);
  }
  .divided {
    border-top: var(--border-width) solid var(--color-border);
    padding: var(--space-8) 0 0;
  }
  h2 {
    align-items: center;
    color: var(--muted);
    display: flex;
    font-size: var(--title-2);
    gap: var(--space-3);
    letter-spacing: 0.12em;
    margin-bottom: var(--space-6);
    text-transform: uppercase;
  }
  h2 :global(.ic) {
    color: var(--accent);
    height: var(--space-6);
    width: var(--space-6);
  }
</style>
