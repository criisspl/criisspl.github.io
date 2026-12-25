# CLAUDE.md

Cristina's personal portfolio. Static site (GitHub Pages), no backend. Every line is here because without it Claude would get something wrong.

## Stack and commands

- Svelte 5 with runes only (`$state`, `$derived`, `$props`; no `export let`, `$:`, `<slot>`, `on:click`), components with `<script lang="ts">`. Vite, strict TypeScript, Node 22.
- Imports with an explicit extension (`.ts`); `import type` for types (`verbatimModuleSyntax`).
- Tests: Vitest in `test/`. E2E: Playwright in `e2e/`, against the built site, mobile viewport.

| What            | Command                           |
| --------------- | --------------------------------- |
| Install         | `npm ci`                          |
| Dev             | `npm run dev`                     |
| Everything (CI) | `npm run validate`                |
| Lint and format | `npm run lint` · `npm run format` |

`validate` = lint + format + types + tests + build + e2e. It has to pass before anything is considered done.

## Project rules

- No CDNs, fonts or third-party scripts: everything is local (fonts in `src/ds/fonts`).
- Mobile first (390x844) and accessible (semantics, contrast, visible focus, `prefers-reduced-motion`).
- Personal texts only in the data file; missing ones are `TODO` placeholders. Don't make anything up about Cristina.
- One PR per change, `feature/<name>` branch, Conventional Commits.
- Site texts, comments and docs in English.
- Don't add dependencies without asking.
