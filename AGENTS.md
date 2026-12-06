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
| Regenerate AI docs | `npm run docs:generate` |
| Verify AI docs are current | `npm run docs:check` |

Before finishing a change, run `npx tsc`, `npm run lint`, and `npm run docs:check`. There is no test runner; verify UI changes by loading the page.

## Where things live

```text
src/data/components.ts       Catalog: components[] and templates[] (slug, name, category, tags, kind)
src/data/site.ts             Repo / changelog / issues URLs
src/utils/componentCode.ts   Copyable TSX snippet per component `kind`   <- source of truth for the "Code" tab
src/utils/templateCode.ts    Copyable TSX snippet per template `kind`
src/utils/componentDocs.ts   Builds the Markdown docs, llms.txt, registry.json, and the "Copy for AI" prompt
src/components/demos/        Live demos, one file per category; registry.ts maps `kind` -> demo
src/components/templates/    The 16 live templates
src/components/ComponentDemo.tsx  Stage that owns autoplay + accent/radius/theme variables
src/pages/                   Routes: Home, Library, Detail, Docs, Templates, TemplateDetail
scripts/generate-ai-docs.ts  Writes docs/ and public/llms*.txt, public/registry.json
docs/                        GENERATED. One Markdown file per component and template
```

## Conventions

- **Styling is Tailwind utilities only.** There is no custom stylesheet beyond `src/styles.css` (design tokens, keyframes). Use the semantic tokens (`bg-page`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `text-accent`) so light and dark both work. Dark is the default theme; light is applied with the `light-mode` class.
- **Responsive demos use container queries** (`@container`, `@sm:`), not viewport breakpoints, because they render inside resizable preview frames.
- **Demos are driven by `DemoContext`** (`step`, `playing`, `variation`). Use `useAuto(...)` for values that follow the autoplay script until the visitor interacts.
- **Avoid synchronous `setState` in effects** (the `react-hooks/set-state-in-effect` rule is on).
- Keep every interactive element accessible: labels, `aria-*`, visible focus, `prefers-reduced-motion`.

## Adding or changing a component

1. Add the entry to `components` in `src/data/components.ts` (unique `slug`, `kind`).
2. Add its copyable snippet to `snippets` in `src/utils/componentCode.ts` under the same `kind`. Snippets that need state start with `const [x, setX] = useState(...)` lines, then the JSX.
3. Add a live demo in the matching `src/components/demos/<Category>.tsx` and register it in `demos/registry.ts`.
4. Run `npm run docs:generate` and commit the changed `docs/` and `public/` files. `docs:check` fails if you forget.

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
