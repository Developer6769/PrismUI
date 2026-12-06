# Pricing tables

Make the right plan easy to understand and even easier to choose.

| | |
| --- | --- |
| Slug | `pricing-tables` |
| Category | Sections |
| Kind | `pricing` |
| Tags | plans, saas, billing |
| Live preview | `/components/pricing-tables` |

## When to use

Comparing plans so a visitor can choose with confidence.

- **Avoid:** Hiding what is included or the billing period.
- **Tip:** Show the price unit ("per seat / month") and make the recommended plan clear in text, not only by highlight.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Pricingtables() {
  return (
    <article className="max-w-sm rounded-xl border border-zinc-700 bg-zinc-900 p-6">
      <p className="text-xs uppercase tracking-widest text-violet-300">Studio</p>
      <p className="mt-4 text-3xl font-semibold text-white">$24 <small className="text-sm font-normal text-zinc-400">/ seat / month</small></p>
      <p className="mt-2 text-sm text-zinc-400">Room to do your best work, together.</p>
      <button className="mt-5 w-full rounded-lg bg-violet-300 py-2.5 text-sm font-medium text-zinc-950">Start your free trial</button>
      <ul className="mt-5 grid gap-2 border-t border-zinc-800 pt-4 text-sm text-zinc-300"><li>✓ Unlimited projects</li><li>✓ Shared team library</li></ul>
    </article>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Hero sections](./hero-sections.md): A confident opening for products with something to say.
- [Testimonials](./testimonials.md): Put thoughtful customer stories front and center.
- [Feature grids](./feature-grids.md): A balanced overview of what makes a product worth trying.
- [Footers](./footers.md): A considered final touch with the links people look for.
