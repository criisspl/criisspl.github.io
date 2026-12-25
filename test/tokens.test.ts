import { describe, expect, it } from "vitest";
import css from "../src/ds/styles.css?raw";

const valueOf = (token: string): string | undefined =>
  new RegExp(`${token}:\\s*([^;]+);`).exec(css)?.[1]?.trim();

describe("design system tokens", () => {
  it.each(["--width-max", "--space-1", "--border-width", "--shadow-pixel", "--touch-min"])(
    "defines %s",
    (token) => {
      expect(valueOf(token)).toBeDefined();
    }
  );

  it.each(["--title-1", "--title-2", "--title-3", "--text-md"])("%s is in rem", (token) => {
    expect(valueOf(token)).toMatch(/^[\d.]+rem$/);
  });
});
