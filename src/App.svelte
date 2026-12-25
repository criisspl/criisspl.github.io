<script lang="ts">
  import { content } from "./data/content.ts";
  import Contacts from "./ui/Contacts.svelte";
  import Project from "./ui/Project.svelte";
  import Section from "./ui/Section.svelte";
  import PlaceholderText from "./ui/PlaceholderText.svelte";

  const base = import.meta.env.BASE_URL;
  const about = { id: "about", name: "About me" };
  const projects = { id: "projects", name: "Projects" };
  const contact = { id: "contact", name: "Contact" };
  const sections = [about, projects, contact];
</script>

<a class="skip" href="#content">Skip to content</a>

<div class="wrapper">
  <header class="sidebar">
    <p class="brand"><span aria-hidden="true">&gt;&nbsp;</span>cristina</p>
    <nav aria-label="Main">
      <ul>
        {#each sections as section (section.id)}
          <li><a href={`#${section.id}`}>{section.name}</a></li>
        {/each}
      </ul>
    </nav>
  </header>

  <main id="content" tabindex="-1">
    <section class="hero" aria-labelledby="title">
      <h1 id="title"><PlaceholderText text={content.name} /></h1>
      <p class="headline"><PlaceholderText text={content.headline} /></p>
    </section>

    <Section id={about.id} title={about.name} icon="person">
      <!-- Keyed by index: static list, and two identical paragraphs would trigger `each_key_duplicate`. -->
      {#each content.about as paragraph, i (i)}
        <p><PlaceholderText text={paragraph} /></p>
      {/each}
    </Section>

    <Section id={projects.id} title={projects.name} icon="folder">
      <div class="projects">
        {#each content.projects as project (project.name)}
          <Project {project} {base} />
        {/each}
      </div>
    </Section>

    <Section id={contact.id} title={contact.name} icon="mail" divided>
      <Contacts contacts={content.contacts} />
    </Section>
  </main>

  <footer>
    <p>Built with Svelte 5 · no trackers, no third-party resources</p>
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
  /* main only receives focus from script (skip link): it is not interactive, no outline needed. */
  main:focus-visible {
    outline: none;
  }
  .wrapper {
    display: grid;
    gap: 0 var(--space-12);
    grid-template-columns: var(--width-sidebar) minmax(0, 1fr);
    margin: 0 auto;
    max-width: var(--width-max);
    padding: 0 var(--space-6);
  }
  .sidebar {
    align-self: start;
    padding: var(--space-12) 0;
    position: sticky;
    top: 0;
  }
  .brand {
    color: var(--accent);
    font: 700 var(--text-sm) / 1.4 var(--mono);
    margin: 0 0 var(--space-6);
  }
  nav ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  nav a {
    align-items: center;
    border-left: var(--border-width) solid transparent;
    color: var(--color-text);
    display: flex;
    font: 500 var(--text-sm) var(--mono);
    min-height: var(--touch-min);
    padding-left: var(--space-3);
    text-decoration: none;
  }
  nav a:hover {
    border-left-color: var(--color-border);
    color: var(--accent);
  }
  main {
    min-width: 0;
    padding: var(--space-12) 0 var(--space-16);
  }
  .hero {
    padding-bottom: var(--space-14);
  }
  h1 {
    color: var(--color-text);
    font-size: var(--title-1);
    margin-bottom: var(--space-2);
    overflow-wrap: anywhere;
  }
  .headline {
    color: var(--muted);
    font-size: var(--text-lg);
    margin: 0;
  }
  p {
    max-width: var(--width-reading);
  }
  .projects {
    display: grid;
    gap: var(--space-8);
  }
  footer {
    color: var(--muted);
    font-size: var(--text-sm);
    grid-column: 2;
    padding-bottom: var(--space-12);
  }
  footer p {
    margin: 0;
  }
  /* The breakpoint (45rem = 720px) cannot use var() in media queries. */
  @media (max-width: 45rem) {
    .wrapper {
      grid-template-columns: 1fr;
    }
    .sidebar {
      padding: var(--space-4) 0;
      position: static;
    }
    nav ul {
      display: flex;
      flex-wrap: wrap;
      gap: 0 var(--space-4);
    }
    main {
      padding-top: var(--space-6);
    }
    footer {
      grid-column: 1;
    }
  }
</style>
