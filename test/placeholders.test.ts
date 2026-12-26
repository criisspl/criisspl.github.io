import { describe, expect, it } from "vitest";
import { content } from "../src/data/content.ts";
import { isPlaceholder, contactHref, publicHref } from "../src/lib/placeholders.ts";

describe("placeholders", () => {
  it("detects pending texts", () => {
    expect(isPlaceholder("TODO: x")).toBe(true);
    expect(isPlaceholder("  TODO: x")).toBe(true);
    expect(isPlaceholder("Showroom")).toBe(false);
    expect(isPlaceholder("TODOS every day")).toBe(false);
    expect(isPlaceholder("todo: x")).toBe(false);
  });

  it("creates no link while the contact is a placeholder", () => {
    expect(contactHref({ label: "Email", value: "TODO: email", prefix: "mailto:" })).toBeNull();
  });

  it("creates the link when the contact is real", () => {
    expect(contactHref({ label: "Email", value: "a@b.es", prefix: "mailto:" })).toBe("mailto:a@b.es");
  });

  it("only links projects with a real URL", () => {
    expect(publicHref("TODO: link")).toBeNull();
    expect(publicHref("https://example.dev")).toBe("https://example.dev");
  });

  it("rejects links that are not https", () => {
    expect(publicHref("javascript:alert(1)")).toBeNull();
    expect(publicHref("http://example.dev")).toBeNull();
    expect(publicHref("data:text/html,x")).toBeNull();
    expect(publicHref("example.dev")).toBeNull();
  });
});

describe("content", () => {
  it("claude-config and Unveil are the first projects", () => {
    expect(content.projects.slice(0, 2).map((p) => p.name)).toEqual(["claude-config", "Unveil"]);
  });

  it("has no repeated project or contact keys", () => {
    const names = content.projects.map((p) => p.name);
    const labels = content.contacts.map((c) => c.label);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
