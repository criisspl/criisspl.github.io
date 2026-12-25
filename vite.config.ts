import { defineConfig, type Plugin } from "vitest/config";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { content } from "./src/data/content.ts";
import { descriptionOf, escapeHtml, titleOf } from "./src/lib/metadata.ts";

// Title and description come from the data file: the texts live only there.
function metadata(): Plugin {
  return {
    name: "metadata",
    transformIndexHtml(html) {
      return html
        .replace(/__TITLE__/g, escapeHtml(titleOf(content)))
        .replace(/__DESCRIPTION__/g, escapeHtml(descriptionOf(content)));
    }
  };
}

// GitHub Pages doesn't allow headers: the CSP goes in a meta tag, in the build only (Vite in dev injects inline code).
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'"
].join("; ");

function csp(): Plugin {
  return {
    name: "csp",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler: () => [
        {
          tag: "meta",
          attrs: { "http-equiv": "Content-Security-Policy", content: CSP },
          injectTo: "head-prepend"
        }
      ]
    }
  };
}

export default defineConfig({
  // Absolute, so assets also load from 404.html on nested paths.
  // The repo is criisspl.github.io, so it is published at the root.
  base: "/",
  plugins: [svelte(), metadata(), csp()],
  build: {
    target: ["es2020", "safari15", "chrome90", "firefox94", "edge90"]
  },
  test: {
    include: ["test/**/*.test.ts"],
    // The tokens test reads styles.css raw; by default Vitest empties CSS.
    css: { include: [/styles\.css/] }
  }
});
