<script lang="ts">
  import { isPlaceholder } from "../lib/placeholders.ts";

  interface Props {
    text: string;
  }

  const { text }: Props = $props();
</script>

{#if isPlaceholder(text)}
  <span class="placeholder" data-placeholder>{text}</span>
{:else}
  {text}
{/if}

<style>
  .placeholder {
    color: var(--warning);
    border: var(--border-thin) dashed var(--warning);
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
    padding: 0 var(--space-chip);
    overflow-wrap: anywhere;
  }
</style>
