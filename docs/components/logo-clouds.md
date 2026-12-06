# Logo clouds

A restrained row of trusted names and familiar partners.

| | |
| --- | --- |
| Slug | `logo-clouds` |
| Category | Sections |
| Kind | `logos` |
| Tags | brands, social proof, grid |
| Live preview | `/components/logo-clouds` |

## When to use

Showing the customers or partners you work with.

- **Avoid:** Logos you do not have permission to show.
- **Tip:** Give each logo an accessible name and keep a consistent visual height.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Logoclouds() {
  return (
    <div className="flex max-w-xl flex-wrap items-center justify-between gap-6 border-y border-zinc-800 py-6 text-sm font-medium tracking-wider text-zinc-400"><span>NORTHSTAR</span><span className="font-serif text-lg">Common</span><span>APERTURE</span><span className="font-serif text-lg">Fieldwork</span></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Hero sections](./hero-sections.md): A confident opening for products with something to say.
- [Pricing tables](./pricing-tables.md): Make the right plan easy to understand and even easier to choose.
- [Testimonials](./testimonials.md): Put thoughtful customer stories front and center.
- [Feature grids](./feature-grids.md): A balanced overview of what makes a product worth trying.
