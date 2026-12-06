# Testimonials

Put thoughtful customer stories front and center.

| | |
| --- | --- |
| Slug | `testimonials` |
| Category | Sections |
| Kind | `testimonial` |
| Tags | quote, social proof, reviews |
| Live preview | `/components/testimonials` |

## When to use

Social proof from a real, named person.

- **Avoid:** Anonymous or invented quotes.
- **Tip:** Use `<figure>` and `<blockquote>` with a `<figcaption>` for the author.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Testimonials() {
  return (
    <figure className="max-w-lg rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <span className="text-5xl leading-none text-violet-300">“</span>
      <blockquote className="mt-3 font-serif text-xl leading-7 text-white">The first tool that feels like it was made for how our team actually thinks.</blockquote>
      <figcaption className="mt-5 flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-violet-200 text-xs text-zinc-900">JM</span><span className="text-sm text-white">Jordan Miller<small className="mt-1 block text-xs text-zinc-400">Design lead, Common Ground</small></span></figcaption>
    </figure>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Hero sections](./hero-sections.md): A confident opening for products with something to say.
- [Pricing tables](./pricing-tables.md): Make the right plan easy to understand and even easier to choose.
- [Feature grids](./feature-grids.md): A balanced overview of what makes a product worth trying.
- [Footers](./footers.md): A considered final touch with the links people look for.
