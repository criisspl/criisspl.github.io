import { describe, expect, it } from "vitest";
import { descriptionOf, escapeHtml, titleOf, projectTitle } from "../src/lib/metadata.ts";

describe("metadata", () => {
  it("uses generic titles and descriptions while there are placeholders", () => {
    expect(titleOf({ name: "TODO: your name" })).toBe("Portfolio");
    expect(descriptionOf({ headline: "TODO: headline" })).toContain("Personal portfolio");
  });

  it("uses the real texts when they exist", () => {
    expect(titleOf({ name: "Ana" })).toBe("Ana · Portfolio");
    expect(descriptionOf({ headline: "Builds websites" })).toBe("Builds websites");
  });

  it("titles a project page with the real name when it exists", () => {
    expect(projectTitle({ name: "Showroom" }, { name: "Ana" })).toBe("Showroom · Ana");
    expect(projectTitle({ name: "Showroom" }, { name: "TODO: your name" })).toBe("Showroom");
  });

  it("escapes HTML", () => {
    expect(escapeHtml(`a"<b>&`)).toBe("a&quot;&lt;b&gt;&amp;");
  });
});
