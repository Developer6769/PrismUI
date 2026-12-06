# Footers

A considered final touch with the links people look for.

| | |
| --- | --- |
| Slug | `footers` |
| Category | Sections |
| Kind | `footer` |
| Tags | links, legal, site map |
| Live preview | `/components/footers` |

## When to use

Closing navigation, legal links and contact points on every page.

- **Avoid:** Putting the primary call to action only in the footer.
- **Tip:** Wrap in `<footer>` and group links with clear headings.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Footers() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-zinc-800 py-6">
      <div><a href="/" className="font-serif text-lg text-white">Prism<span className="text-violet-300">®</span></a><p className="mt-1 text-xs text-zinc-500">Good work deserves a good home.</p></div>
      <nav className="flex gap-5 text-sm text-zinc-400"><a href="/about">About</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a></nav>
    </footer>
  );
}
```

## Structure and accessibility

- Elements used: `a`, `nav`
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
- [Testimonials](./testimonials.md): Put thoughtful customer stories front and center.
- [Feature grids](./feature-grids.md): A balanced overview of what makes a product worth trying.
