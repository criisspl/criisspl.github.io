import { describe, expect, it } from "vitest";
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import Contacts from "../src/ui/Contacts.svelte";
import Section from "../src/ui/Section.svelte";
import type { Contact } from "../src/lib/types.ts";

describe("Section.svelte", () => {
  const children = createRawSnippet(() => ({ render: () => "<p>body</p>" }));
  const { body } = render(Section, { props: { id: "demo", title: "Demo", icon: "person", children } });

  it("the h2 holds the icon, hidden from screen readers, and the title", () => {
    expect(body).toMatch(
      /<h2 id="t-demo"[^>]*><svg [^>]*aria-hidden="true"[^>]*>.*<\/svg>(?:<!---->)?Demo<\/h2>/s
    );
  });

  it("aria-labelledby points to the h2 id and the content is rendered", () => {
    expect(body).toContain('id="demo"');
    expect(body).toContain('aria-labelledby="t-demo"');
    expect(body).toContain("<p>body</p>");
  });
});

describe("Contacts.svelte", () => {
  const contacts: Contact[] = [
    { label: "Email", value: "a@b.dev", prefix: "mailto:" },
    { label: "GitHub", value: "TODO: username", prefix: "https://github.com/" }
  ];

  it("links the real contact", () => {
    const { body } = render(Contacts, { props: { contacts } });
    expect(body).toContain('href="mailto:a@b.dev"');
    expect(body).toContain("Email");
  });

  it("marks the pending contact without linking it", () => {
    const { body } = render(Contacts, { props: { contacts } });
    expect(body).toContain("data-placeholder");
    expect(body).not.toContain("github.com");
  });
});
