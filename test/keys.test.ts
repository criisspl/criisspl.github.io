import { describe, expect, it, vi } from "vitest";
import { render } from "svelte/server";
import Project from "../src/ui/Project.svelte";

vi.mock("../src/data/content.ts", () => ({
  content: {
    name: "Ana",
    headline: "Dev",
    about: ["Repeated", "Repeated"],
    projects: [],
    contacts: []
  }
}));

describe("{#each} keys with duplicates", () => {
  it("Project renders repeated technologies without throwing", () => {
    const project = {
      slug: "p",
      name: "P",
      description: "D",
      technologies: ["a", "a"],
      repo: "https://example.dev"
    };
    const { body } = render(Project, { props: { project, base: "/" } });
    expect(body.match(/<li[^>]*>a<\/li>/g)).toHaveLength(2);
  });

  it("App renders repeated about paragraphs without throwing", async () => {
    const { default: App } = await import("../src/App.svelte");
    const { body } = render(App);
    expect(body.match(/Repeated/g)).toHaveLength(2);
  });
});
