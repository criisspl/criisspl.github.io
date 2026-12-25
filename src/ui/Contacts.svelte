<script lang="ts">
  import { contactHref } from "../lib/placeholders.ts";
  import type { Contact } from "../lib/types.ts";
  import ExternalLink from "./ExternalLink.svelte";
  import Icon from "./Icon.svelte";
  import PlaceholderText from "./PlaceholderText.svelte";

  interface Props {
    contacts: Contact[];
  }

  const { contacts }: Props = $props();
  const icons = { Email: "mail", GitHub: "code", LinkedIn: "person" } as const;
</script>

<ul class="contacts">
  {#each contacts as contact (contact.label)}
    {@const href = contactHref(contact)}
    {@const icon = icons[contact.label as keyof typeof icons]}
    <li>
      <span class="label">
        {#if icon}<Icon name={icon} />{/if}{contact.label}
      </span>
      {#if href?.startsWith("mailto:")}
        <a class="content-link" {href}>{contact.value}</a>
      {:else if href}
        <ExternalLink {href}>{contact.value}</ExternalLink>
      {:else}
        <PlaceholderText text={contact.value} />
      {/if}
    </li>
  {/each}
</ul>

<style>
  .contacts {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .contacts li {
    padding: var(--space-1) 0;
  }
  .label {
    align-items: center;
    color: var(--muted);
    display: flex;
    gap: var(--space-2);
  }
</style>
