# Portfolio

[![CI](https://github.com/criisspl/criisspl.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/criisspl/criisspl.github.io/actions/workflows/ci.yml)

Personal portfolio: a static Svelte 5 website with a calm pixel look (Calm Pixel), in English, published on GitHub Pages.

## Principles

- Static with no backend: everything is resolved at build time.
- No CDNs, fonts or third-party scripts: fonts and images are local. The build adds a CSP in a `<meta>` (`default-src 'self'`).
- Mobile first (390x844) and accessible.
- Personal texts live in a single data file.

## Stack

- Svelte 5, with runes only (`$state`, `$derived`, `$props`), and components with `<script lang="ts">`.
- Strict TypeScript and Vite.
- Vitest (unit) and Playwright (e2e).
- Node 22 (see `.nvmrc`; `package.json` requires `>=22`).

## Getting started

```sh
npm ci
npm run dev
```

## Scripts

| Script                       | What it does                                                     |
| ---------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                | Vite development server.                                         |
| `npm run build`              | Builds to `dist/`, creates `dist/404.html` and prerenders pages. |
| `npm run preview`            | Serves `dist/` on port 4173 (fails if it is taken).              |
| `npm run lint`               | oxlint on `.ts`/`.js` and ESLint on `.svelte`.                   |
| `npm run format`             | oxfmt, writes the changes.                                       |
| `npm run format:check`       | oxfmt, check only.                                               |
| `npm run typecheck`          | `svelte-check` with `--fail-on-warnings`.                        |
| `npm test`                   | Unit tests with Vitest.                                          |
| `npm run check-placeholders` | Fails if there are pending texts left in `src/data/content.ts`.  |
| `npm run e2e`                | Builds and runs Playwright.                                      |
| `npm run validate`           | Lint, format, types, tests and e2e (with build). CI runs this.   |

## Architecture

Dependencies flow `data → lib → ui / ds`:

- `data` holds the content.
- `lib` has the pure logic and its types, without Svelte.
- `ui` are the components, which read the data and use the tokens from `ds`.

```text
src/
  data/content.ts     # the only file with personal texts
  lib/                # types, placeholders, pending, metadata, route
  ui/                 # Section, Project, Contacts, PlaceholderText, NotFound
  ds/                 # styles.css (tokens), fonts.css, fonts/ (woff2 and OFL licenses)
  App.svelte          # home page
  main.ts             # mounts App or NotFound depending on the path
scripts/              # check-placeholders, copy-404, prerender
test/                 # Vitest
e2e/                  # Playwright
```

`vite.config.ts` includes two plugins: one fills in the title and description of `index.html` from the data, and another adds the CSP at build time.

## Content and placeholders

All personal texts are in `src/data/content.ts`. A pending text is a placeholder: a string that starts with `TODO` followed by a colon. The site shows it highlighted with a dashed border (`PlaceholderText.svelte`), and the related contact and project links aren't generated until it is filled in.

To fill it in, replace the string with the real text. Nothing else needs to change.

`npm run check-placeholders` lists the pending fields and exits with code 1 if there are any. It only reads `src/data/content.ts`. CI runs it only on `push` to `main`, after `validate`: while there are placeholders, the `validate` job fails on `main` and `deploy` doesn't run, so a half-finished portfolio is never published. It doesn't run on PRs.

## Unveil demo

`public/unveil/` is the built Unveil app, served at `/unveil/` as its live demo. Don't edit it by hand: to update it, run `npm run build` in the Unveil repo and then `node scripts/update-unveil.mjs path/to/unveil` here.

## Design system

The tokens are in `src/ds/styles.css`. Components don't use their own measurements, only these tokens.

- Typography: Inter (body, 17px) and JetBrains Mono (headings and menu). Sizes: `--title-1/2/3`, `--text-xs/sm/md/lg`.
- Space: 0.25rem (4px) base, `--space-N` with N in 1, 2, 3, 4, 5, 6, 7, 8, 12, 14 and 16.
- Border: `--border-width` 4px and `--border-thin` 2px. Shadow: `--shadow-pixel`.
- Minimum touch target: `--touch-min` 44px.
- Single breakpoint: 45rem (720px): one column below it. It lives only in `App.svelte` (media queries don't allow `var()`).
- Local fonts in `src/ds/fonts/` (woff2), with their OFL licenses in `src/ds/fonts/licenses/`.

## Accessibility

- "Skip to content" skip link: the first focus of the page; it moves focus to `<main id="content" tabindex="-1">`.
- Decorations with `aria-hidden="true"` (for example, the heading icons and the ↗ arrow on external links).
- Dark palette with colors defined as tokens; `test/contrast.test.ts` checks that the token color pairs meet WCAG AA (4.5 text, 3 borders).
- `prefers-reduced-motion: reduce` turns off smooth scrolling, transitions and animations.
- Visible focus with `:focus-visible` and touch targets of at least 44px in the navigation.

## Tests

- Unit (`test/`, Vitest): `npm test`.
- E2E (`e2e/`, Playwright) against the built site, with two projects: `mobile` (390x844) and `desktop` (1280x800). The same tests run on both.

```sh
npx playwright install chromium   # first time only
npm run e2e                       # build + Playwright
```

Playwright starts `npm run preview` on `http://localhost:4173/`. Outside CI it reuses a server already running on that port; if something else is using the port, free it first.

## CI/CD

The `.github/workflows/ci.yml` workflow runs on `push` to `main`, on PRs and manually (`workflow_dispatch`). On PRs, old runs are cancelled.

- `validate`: `npm ci`, installs Playwright's Chromium, `npm run validate`. On `main` it also runs `check-placeholders` and uploads `dist/` as a Pages artifact. If it fails, it uploads the Playwright report.
- `deploy`: only on `push` to `main` and after `validate`; publishes to GitHub Pages.

Deployment notes:

- `base: "/"` in `vite.config.ts` is absolute, so that assets also load from `404.html` on nested paths. If the repo name changes or a custom domain is added, it has to be changed.
- GitHub Pages serves `404.html` (a copy of `index.html`) for unknown paths; `main.ts` detects that it isn't the home page and mounts `NotFound`.
- GitHub Pages requires a public repository or a plan that allows it for private repositories.

## Conventions

- One PR per change, from a `feature/<name>` branch.
- Conventional Commits.
- Site texts, comments and docs in English.
- Don't add dependencies without asking.
- Run `npm run validate` before considering anything done.

## Pending

Screenshots and a project license.
