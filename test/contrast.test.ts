import { describe, expect, it } from "vitest";
import css from "../src/ds/styles.css?raw";

function color(token: string): string {
  const m = new RegExp(`--${token}:\\s*(#[0-9a-fA-F]{6})\\b`).exec(css);
  if (!m?.[1]) throw new Error(`Token --${token} not found as #rrggbb`);
  return m[1];
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

// WCAG 2.x AA: 4.5 for normal text, 3 for graphical components (borders).
const TEXT_PAIRS: [string, string][] = [
  ["color-text", "bg"],
  ["color-text", "panel"],
  ["muted", "bg"],
  ["muted", "panel"],
  ["accent", "bg"],
  ["accent", "panel"],
  ["warning", "bg"],
  ["warning", "panel"],
  ["bg", "accent"] // skip-link
];

describe("WCAG AA contrast of the color tokens", () => {
  it.each(TEXT_PAIRS)("text --%s on --%s >= 4.5", (fg, bg) => {
    expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["bg", "panel"])("border --color-border on --%s >= 3", (bg) => {
    expect(contrast(color("color-border"), color(bg))).toBeGreaterThanOrEqual(3);
  });
});
