@AGENTS.md

# Claude Code notes

- Read `AGENTS.md` (imported above) first; it has the commands, layout, and conventions.
- To understand a component, read `docs/components/<slug>.md` rather than scanning `src/`. Find slugs in `public/registry.json`.
- After touching `src/data/components.ts`, `src/utils/componentCode.ts` or `src/utils/templateCode.ts`, run `npm run docs:generate` and include the output in the commit.
- Verify UI changes in the running app (`npm run dev`), in dark and light, at desktop and ~390px width.
- Workflow preference set by the repo owner: do the work on a new branch, commit as you go, and once it passes `npx tsc`, `npm run lint` and `npm run docs:check`, merge the branch into `main` with `--no-ff` and push, without waiting to be asked.
