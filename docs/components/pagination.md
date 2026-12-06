# Pagination

Move through long lists with a clear sense of progress.

| | |
| --- | --- |
| Slug | `pagination` |
| Category | Navigation |
| Kind | `pagination` |
| Tags | pages, table, navigation |
| Live preview | `/components/pagination` |

## When to use

Moving through long result sets in pages.

- **Avoid:** Infinite lists where position and totals do not matter.
- **Tip:** Label previous and next, mark the current page with `aria-current`, and disable at the ends.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Pagination() {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-1">
      <button aria-label="Previous page" className="size-8 rounded-md border border-zinc-700 text-zinc-300">←</button>
      <button aria-current="page" className="size-8 rounded-md bg-violet-300 text-sm text-zinc-950">1</button>
      <button className="size-8 rounded-md border border-zinc-700 text-sm text-zinc-300">2</button>
      <button className="size-8 rounded-md border border-zinc-700 text-sm text-zinc-300">3</button>
      <button aria-label="Next page" className="size-8 rounded-md border border-zinc-700 text-zinc-300">→</button>
    </nav>
  );
}
```

## Structure and accessibility

- Elements used: `nav`, `button`
- ARIA roles: none
- ARIA attributes: `aria-label`, `aria-current`
- Guidance: Wrap link groups in `<nav aria-label="…">` and use `aria-current` on the active item.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Navbar](./navbar.md): A lightweight responsive navigation bar for product interfaces.
- [Sidebar](./sidebar.md): A compact, scannable way to move around a larger product.
- [Breadcrumbs](./breadcrumbs.md): Show people exactly where they are in a nested journey.
- [Tabs](./tabs.md): Switch between related views without losing your place.
