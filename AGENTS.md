# AGENTS.md

Guidance for AI coding agents (and humans) working in this repository. `CLAUDE.md` imports this file.

## What this is

Prism UI is a React 19 + TypeScript + Tailwind CSS 4 showcase site for 59 copy-paste components and 16 page templates. Built with Vite 6, React Router 7, Framer Motion and lucide-react. There is no component package: the product is the example code people copy.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Dev server | `npm run dev` |
| Type-check + production build | `npm run build` |
| Lint | `npm run lint` |
| End-to-end tests | `npm test` (first time: `npm run test:install`) |
| Regenerate AI docs | `npm run docs:generate` |
| Verify AI docs are current | `npm run docs:check` |

Before finishing a change, run `npx tsc`, `npm run lint`, `npm run docs:check` and `npm test`. Tests live in `e2e/` (Playwright, one spec per feature area, including an axe accessibility scan); add or update one when behavior changes.

## Where things live

One purpose per file: a component, hook, helper, constant or type each gets its own file, named after what it exports.

```text
src/
  main.tsx, App.tsx, AppRoutes.tsx   Entry, theme + layout shell, route table
  styles.css                         Tailwind entry: design tokens and keyframes only
  data/                              Catalog and static data (components, templates, categories, accents, site URLs)
  types/                             Shared types (LibraryComponent, Template, ComponentCategory, SortOption)
  snippets/components/<kind>.ts      Copyable TSX for each component `kind`   <- source of truth for the "Code" tab
  snippets/templates/<kind>.ts       Copyable TSX for each template `kind`
  classes/                           Shared Tailwind class helpers (container, buttonClass, surfaceCard)
  utils/                             Pure helpers (cn, componentCode, templateCode, filterComponents, ...)
  hooks/                             useTheme, useCopyToClipboard, useDocumentTitle, useScrollOnNavigate, useSourceStats
  docs/                              Builders for the Markdown docs, llms.txt, registry.json and the "Copy for AI" prompt
  pages/<route>/                     One folder per route: <Route>Page.tsx composes small section components
  components/
    ui/                              Primitives (ButtonLink, Eyebrow, Breadcrumbs, DisplayHeading, PageHero)
    layout/                          AppLayout, Header (+ header/), Footer (+ footer/)
    brand/  code/  feedback/         Logo, code viewer, not-found and loading views
    library/                         Component cards and their lazy preview
    workbench/                       Preview/Code frame shared by the detail pages
    demos/<category>/<Name>Demo.tsx  Live demos, one per file; registry.ts maps `kind` -> demo
    demos/{context,kit,data}/        Demo context, tiny demo UI kit, demo sample data
    templates/designs/<Name>.tsx     The 16 live templates; templates/shared/ holds their helpers
e2e/                                 Playwright specs (start the dev server themselves)
scripts/generate-ai-docs.ts          Writes docs/ and public/llms*.txt, public/registry.json
docs/                                GENERATED. One Markdown file per component and template
```

## Conventions

- **Styling is Tailwind utilities only.** There is no custom stylesheet beyond `src/styles.css` (design tokens, keyframes). Use the semantic tokens (`bg-page`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `text-accent`) so light and dark both work. Dark is the default theme; light is applied with the `light-mode` class.
- **Responsive demos use container queries** (`@container`, `@sm:`), not viewport breakpoints, because they render inside resizable preview frames.
- **Card previews do not autoplay.** In `compact` mode `ComponentDemo` only plays while hovered; the detail page plays on its own. Both stop for `prefers-reduced-motion` and after the visitor interacts.
- **Demos are driven by `DemoContext`** (`step`, `playing`, `variation`). Use `useAuto(...)` for values that follow the autoplay script until the visitor interacts.
- **Avoid synchronous `setState` in effects** (the `react-hooks/set-state-in-effect` rule is on).
- **One purpose per file.** Do not add a second component, hook or unrelated constant to an existing file; create a new file next to it. Pages stay thin: they compose section components from their own folder.
- Keep every interactive element accessible: labels, `aria-*`, visible focus, `prefers-reduced-motion`.

## Adding or changing a component

1. Add the entry to `components` in `src/data/components.ts` (unique `slug`, `kind`).
2. Add `src/snippets/components/<kind>.ts` (default export: the JSX string) and register it in `src/snippets/components/index.ts`. Snippets that need state start with `const [x, setX] = useState(...)` lines, then the JSX.
3. Add a live demo `src/components/demos/<category>/<Name>Demo.tsx` and register it in `demos/registry.ts`.
4. Run `npm run docs:generate` and commit the changed `docs/` and `public/` files. `docs:check` fails if you forget.

`npm run docs:generate` links `llms.txt` to the docs on GitHub. Set `DOCS_BASE_URL` (no trailing slash) when generating to point those links at your own host.

Never edit `docs/**`, `public/llms.txt`, `public/llms-full.txt` or `public/registry.json` by hand; they are overwritten.

## Machine-readable surface (for tools that consume Prism)

- `/llms.txt`: index following the llms.txt convention
- `/llms-full.txt`: every component and template doc in one file
- `/registry.json`: catalog with slug, category, tags, and doc path for each item
- Each component page has a **Copy for AI** button that copies a prompt-ready Markdown doc

## Git workflow

- Never commit to `main` directly. Make each change on its own branch (`feat/…`, `fix/…`, `chore/…`, `refactor/…`) with focused commits using Conventional Commit messages.
- Commit under the repository owner's configured git identity. Do not add `Co-Authored-By` trailers.
- Do not put personal data (email addresses, local paths) in code, docs, or commit messages.
