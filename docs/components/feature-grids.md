# Feature grids

A balanced overview of what makes a product worth trying.

| | |
| --- | --- |
| Slug | `feature-grids` |
| Category | Sections |
| Kind | `features` |
| Tags | benefits, grid, marketing |
| Live preview | `/components/feature-grids` |

## When to use

Summarising three to six benefits side by side.

- **Avoid:** Long lists; they stop being scannable.
- **Tip:** Lead each item with a benefit in the heading, then one line of detail.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Featuregrids() {
  return (
    <section aria-label="What makes us different" className="grid gap-3 sm:grid-cols-3">
      <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:-translate-y-0.5 hover:border-violet-500/60">
        <span className="grid size-8 place-items-center rounded-lg bg-violet-400/10 text-xs text-violet-300">01</span>
        <h2 className="mt-4 font-medium text-white">Less busywork</h2>
        <p className="mt-2 text-sm leading-5 text-zinc-400">Give important work more room to breathe.</p>
        <span className="mt-4 block text-[10px] tracking-widest text-zinc-500">MADE FOR FOCUS</span>
      </article>
      <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:-translate-y-0.5 hover:border-violet-500/60">
        <span className="grid size-8 place-items-center rounded-lg bg-violet-400/10 text-xs text-violet-300">02</span>
        <h2 className="mt-4 font-medium text-white">Better together</h2>
        <p className="mt-2 text-sm leading-5 text-zinc-400">Bring people into the same conversation.</p>
        <span className="mt-4 block text-[10px] tracking-widest text-zinc-500">BUILT FOR TEAMS</span>
      </article>
      <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:-translate-y-0.5 hover:border-violet-500/60">
        <span className="grid size-8 place-items-center rounded-lg bg-violet-400/10 text-xs text-violet-300">03</span>
        <h2 className="mt-4 font-medium text-white">Made to last</h2>
        <p className="mt-2 text-sm leading-5 text-zinc-400">A reliable foundation that grows with you.</p>
        <span className="mt-4 block text-[10px] tracking-widest text-zinc-500">READY TO GROW</span>
      </article>
    </section>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: `aria-label`
- Guidance: Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Hero sections](./hero-sections.md): A confident opening for products with something to say.
- [Pricing tables](./pricing-tables.md): Make the right plan easy to understand and even easier to choose.
- [Testimonials](./testimonials.md): Put thoughtful customer stories front and center.
- [Footers](./footers.md): A considered final touch with the links people look for.
