import { describe, expect, it } from "vitest";
import { content } from "../src/data/content.ts";
import { isPlaceholder, publicHref } from "../src/lib/placeholders.ts";

// Files in public/screenshots (no @types/node: Vite resolves the glob).
const inPublic = new Set(
  Object.keys(import.meta.glob("../public/screenshots/*", { query: "?url", eager: true })).map((f) =>
    f.replace("../public/", "")
  )
);

describe("content", () => {
  it("does not repeat technologies within a project", () => {
    for (const project of content.projects) {
      expect(new Set(project.technologies).size, project.name).toBe(project.technologies.length);
    }
  });

  it("does not repeat project names (the {#each} key)", () => {
    const names = content.projects.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("every slug is unique and valid in a URL", () => {
    const slugs = content.projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("every published repo and demo link is valid https", () => {
    for (const p of content.projects) {
      for (const url of [p.repo, p.demo]) {
        if (url === undefined || isPlaceholder(url)) continue;
        expect(publicHref(url), `${p.name}: ${url}`).not.toBeNull();
      }
    }
  });

  it("every screenshot exists in public/ and has alt text", () => {
    for (const p of content.projects) {
      if (!p.caseStudy?.screenshot) continue;
      expect(inPublic.has(p.caseStudy.screenshot.src), p.caseStudy.screenshot.src).toBe(true);
      expect(p.caseStudy.screenshot.alt.trim(), p.name).not.toBe("");
    }
  });

  it("every linked APK exists in public/", () => {
    const apks = Object.keys(import.meta.glob("../public/apk/*", { query: "?url", eager: true }));
    for (const p of content.projects) {
      if (p.apk) expect(apks, p.name).toContain(`../public/${p.apk}`);
    }
  });

  it("does not repeat contact labels (the {#each} key)", () => {
    const labels = content.contacts.map((c) => c.label);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
