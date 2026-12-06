# Hero sections

A confident opening for products with something to say.

| | |
| --- | --- |
| Slug | `hero-sections` |
| Category | Sections |
| Kind | `hero` |
| Tags | landing page, marketing, headline |
| Live preview | `/components/hero-sections` |

## When to use

The opening of a landing page: one clear promise and one primary action.

- **Avoid:** More than one `<h1>` or competing calls to action.
- **Tip:** Keep the headline short and make sure text contrast holds over any background image.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Herosections() {
  return (
    <section className="mx-auto max-w-2xl py-16 text-center">
      <p className="text-xs uppercase tracking-[.2em] text-violet-300">A better way to work</p>
      <h1 className="mt-5 text-5xl font-medium tracking-tight text-white">Make good work<br /><em className="font-serif text-violet-200">feel effortless.</em></h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-zinc-400">A thoughtful workspace for people building what’s next.</p>
      <a href="/start" className="mt-6 inline-flex rounded-lg bg-violet-300 px-4 py-3 text-sm font-medium text-zinc-950">Find your flow →</a>
    </section>
  );
}
```

## Structure and accessibility

- Elements used: `a`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Pricing tables](./pricing-tables.md): Make the right plan easy to understand and even easier to choose.
- [Testimonials](./testimonials.md): Put thoughtful customer stories front and center.
- [Feature grids](./feature-grids.md): A balanced overview of what makes a product worth trying.
- [Footers](./footers.md): A considered final touch with the links people look for.
