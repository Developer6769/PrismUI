# Sidebar

A compact, scannable way to move around a larger product.

| | |
| --- | --- |
| Slug | `sidebar` |
| Category | Navigation |
| Kind | `sidebar` |
| Tags | menu, dashboard, navigation |
| Live preview | `/components/sidebar` |

## When to use

Persistent navigation in app-like layouts with many sections.

- **Avoid:** Marketing pages, where a top navbar is lighter.
- **Tip:** Highlight the active item and keep the list in a `<nav>` landmark.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Sidebar() {
  return (
    <aside className="grid max-w-xs gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-3 text-sm">
      <a href="/overview" className="rounded-lg bg-violet-950/50 px-3 py-2 text-violet-200">Overview</a>
      <a href="/projects" className="rounded-lg px-3 py-2 text-zinc-400 hover:bg-zinc-800">Projects <span className="float-right">8</span></a>
      <a href="/settings" className="rounded-lg px-3 py-2 text-zinc-400 hover:bg-zinc-800">Settings</a>
    </aside>
  );
}
```

## Structure and accessibility

- Elements used: `a`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Wrap link groups in `<nav aria-label="…">` and use `aria-current` on the active item.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Navbar](./navbar.md): A lightweight responsive navigation bar for product interfaces.
- [Breadcrumbs](./breadcrumbs.md): Show people exactly where they are in a nested journey.
- [Tabs](./tabs.md): Switch between related views without losing your place.
- [Pagination](./pagination.md): Move through long lists with a clear sense of progress.
