# Prism UI

Prism is a React component and template library for exploring thoughtful UI, previewing responsive layouts, and copying code to use in your own projects.

## Features

- Browse components across seven categories, with searchable listings.
- Preview component variations in dark or light mode and at desktop, tablet, or mobile widths.
- Customize accent colors and corner radius, then copy component examples.
- Explore sixteen starter templates with distinct color themes and layouts, including mobile apps, nonprofits, real estate, and wellness studios.
- Switch between live template previews and copyable React/TypeScript examples.

## Getting started

### Requirements

- Node.js 18.18+, 20.9+, or 22+ (see `engines` in `package.json`)
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run dev:host` | Start the dev server on all network interfaces (for testing on other devices). |
| `npm run build` | Type-check and create a production bundle. |
| `npm run lint` | Lint the project with ESLint. |
| `npm run docs:generate` | Regenerate `docs/` and the `llms.txt` / `registry.json` files. |
| `npm run docs:check` | Fail if the generated docs are out of date. |
| `npm test` | Run the Playwright end-to-end and accessibility tests (first time: `npm run test:install`). |
| `npm run preview` | Preview the production build locally. |
| `npm run preview:host` | Preview the production build on all network interfaces. |

## AI-first

Prism is designed to be easy for AI tools to read and use:

- **Docs for every component and template** in [`docs/`](docs/README.md): requirements, full code, accessibility notes, and related items.
- **`/llms.txt`, `/llms-full.txt` and `/registry.json`** are served by the site for agents that browse it.
- **Copy for AI** on each component page copies a prompt-ready version of that doc.
- **[`AGENTS.md`](AGENTS.md) and [`CLAUDE.md`](CLAUDE.md)** describe the repo layout, commands and conventions for coding agents.

The docs are generated from the catalog and example code. After changing either, run `npm run docs:generate`; `npm run docs:check` fails if they are stale.

## Deploying

`npm run build` writes a static site to `dist/`. Two optional environment variables shape the build:

- `BASE_PATH`: the sub-path the site is served from, e.g. `/PrismUI/` on GitHub Pages (default `/`).
- `SITE_URL`: the public origin, e.g. `https://example.com`. When set, the build also writes `sitemap.xml` and adds canonical and social-image tags.

A manual GitHub Pages workflow is included (`.github/workflows/deploy.yml`).

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Framer Motion
- Lucide icons

## Project structure

Every file has one purpose: one component, hook, helper, constant or type per file.

```text
src/
  pages/<route>/    One folder per route; the page file composes small section components
  components/       ui, layout, library, workbench, demos (one per component), templates (one per design)
  snippets/         Copyable code, one file per component and template
  data/  types/     Catalog, static data and shared types
  hooks/  utils/    Hooks and pure helpers
  docs/             Builders for the generated Markdown docs
  styles.css        Tailwind entry: design tokens (light/dark) and a few keyframes
```

See [`AGENTS.md`](AGENTS.md) for the full map.

## Styling

The whole UI is built with Tailwind CSS 4 utilities. Colors come from semantic tokens defined in `src/styles.css`
(`bg-page`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `text-accent`, …) that switch automatically between the dark and light themes.

## Using the examples

The code shown in component and template details is intended as a starting point for your own app. The examples use Tailwind CSS utility classes; install and configure Tailwind CSS 4 in your project to use them as-is. Adjust the content, colors, and layout to fit your product.

## License

[MIT](LICENSE) © 2026 Aleksandar Ovcharov & Angel Angelov
