# Navbar

A lightweight responsive navigation bar for product interfaces.

| | |
| --- | --- |
| Slug | `navbar` |
| Category | Navigation |
| Kind | `navbar` |
| Tags | header, links, navigation |
| Live preview | `/components/navbar` |

## When to use

Top-level navigation on every page, with a collapsing menu on small screens.

- **Avoid:** More than about 6 items or hiding the primary action in a menu.
- **Tip:** Use `<nav aria-label>`, mark the current page with `aria-current`, and make the menu button `aria-expanded`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Navbar() {
  return (
    <nav aria-label="Primary navigation" className="relative flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm">
      <a href="/" className="font-serif text-lg text-white">Prism<span className="text-violet-300">®</span></a>
      <div className="hidden items-center gap-6 text-zinc-400 sm:flex">
        <a href="/work" aria-current="page" className="hover:text-white">Work</a>
        <a href="/about" className="hover:text-white">About</a>
        <a href="/journal" className="hover:text-white">Journal</a>
      </div>
      <a href="/contact" className="hidden rounded-lg bg-violet-300 px-3 py-2 font-medium text-zinc-950 sm:inline-flex">Let’s talk ↗</a>
      <details className="group relative sm:hidden">
        <summary className="cursor-pointer list-none rounded-lg border border-zinc-700 px-3 py-2 text-zinc-200">Menu</summary>
        <div className="absolute right-0 top-full z-10 mt-2 grid min-w-40 gap-1 rounded-lg border border-zinc-700 bg-zinc-900 p-2 shadow-xl">
          <a href="/work" aria-current="page" className="rounded px-3 py-2 text-zinc-200 hover:bg-zinc-800">Work</a>
          <a href="/about" className="rounded px-3 py-2 text-zinc-300 hover:bg-zinc-800">About</a>
          <a href="/journal" className="rounded px-3 py-2 text-zinc-300 hover:bg-zinc-800">Journal</a>
          <a href="/contact" className="mt-1 rounded-lg bg-violet-300 px-3 py-2 text-center font-medium text-zinc-950">Let’s talk ↗</a>
        </div>
      </details>
    </nav>
  );
}
```

## Structure and accessibility

- Elements used: `nav`, `a`, `details`
- ARIA roles: none
- ARIA attributes: `aria-label`, `aria-current`
- Guidance: Wrap link groups in `<nav aria-label="…">` and use `aria-current` on the active item.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Sidebar](./sidebar.md): A compact, scannable way to move around a larger product.
- [Breadcrumbs](./breadcrumbs.md): Show people exactly where they are in a nested journey.
- [Tabs](./tabs.md): Switch between related views without losing your place.
- [Pagination](./pagination.md): Move through long lists with a clear sense of progress.
