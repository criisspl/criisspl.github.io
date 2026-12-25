import { describe, expect, it } from "vitest";
import { listPending } from "../src/lib/pending.ts";
import type { Content } from "../src/lib/types.ts";

const project = {
  slug: "p",
  name: "P",
  description: "D",
  technologies: ["Svelte"],
  repo: "https://example.dev"
};
const contact = { label: "Email", value: "a@b.es", prefix: "mailto:" };

const filled: Content = {
  name: "Ana",
  headline: "Developer",
  about: ["One", "Two"],
  projects: [project],
  contacts: [contact]
};

describe("listPending", () => {
  it("returns an empty list if everything is filled in", () => {
    expect(listPending(filled)).toEqual([]);
  });

  it("flags the demo if it is a placeholder", () => {
    const content: Content = { ...filled, projects: [{ ...project, demo: "TODO: demo" }] };
    expect(listPending(content)).toEqual(["projects[0].demo"]);
  });

  it("flags the case study texts that are placeholders", () => {
    const caseStudy = { problem: "TODO: problem", features: ["A", "TODO: b"], decisions: ["TODO: c"] };
    const content: Content = { ...filled, projects: [{ ...project, caseStudy }] };
    expect(listPending(content)).toEqual([
      "projects[0].caseStudy.problem",
      "projects[0].caseStudy.features[1]",
      "projects[0].caseStudy.decisions[0]"
    ]);
  });

  it("returns the path of each pending field", () => {
    const content: Content = {
      ...filled,
      name: "TODO: name",
      about: ["One", "TODO: two"],
      projects: [{ ...project, repo: "TODO: link", technologies: ["Svelte", "TODO: another"] }],
      contacts: [contact, { label: "GitHub", value: "TODO: username", prefix: "https://github.com/" }]
    };
    expect(listPending(content)).toEqual([
      "name",
      "about[1]",
      "projects[0].repo",
      "projects[0].technologies[1]",
      "contacts[1].value"
    ]);
  });
});
