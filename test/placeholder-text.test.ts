import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import PlaceholderText from "../src/ui/PlaceholderText.svelte";

describe("PlaceholderText.svelte", () => {
  it("marks pending text with data-placeholder", () => {
    expect(render(PlaceholderText, { props: { text: "TODO: x" } }).body).toContain("data-placeholder");
  });

  it("does not mark real text", () => {
    const { body } = render(PlaceholderText, { props: { text: "Hello" } });
    expect(body).toContain("Hello");
    expect(body).not.toContain("data-placeholder");
  });
});
