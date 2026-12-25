<script lang="ts">
  interface Props {
    home: string;
  }

  const { home }: Props = $props();
</script>

<main class="page">
  <h1>404</h1>
  <p>This page doesn't exist.</p>
  <p><a href={home}>Back to home</a></p>
</main>

<style>
  .page {
    margin: 0 auto;
    max-width: var(--width-max);
    padding: var(--space-16) var(--space-4);
  }
</style>
