# Breadcrumbs

Show people exactly where they are in a nested journey.

| | |
| --- | --- |
| Slug | `breadcrumbs` |
| Category | Navigation |
| Kind | `breadcrumb` |
| Tags | path, hierarchy, navigation |
| Live preview | `/components/breadcrumbs` |

## When to use

Showing where a page sits in a hierarchy and offering a way back up.

- **Avoid:** Pages that are only one level deep.
- **Tip:** Wrap in `<nav aria-label="Breadcrumb">` and mark the last item `aria-current="page"`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Breadcrumbs() {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500">
      <a href="/" className="hover:text-white">Workspace</a><span>/</span>
      <a href="/projects" className="hover:text-white">Projects</a><span>/</span>
      <span aria-current="page" className="text-zinc-200">Website refresh</span>
    </nav>
  );
}
```

## Structure and accessibility

- Elements used: `nav`, `a`
- ARIA roles: none
- ARIA attributes: `aria-label`, `aria-current`
- Guidance: Wrap link groups in `<nav aria-label="…">` and use `aria-current` on the active item.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Navbar](./navbar.md): A lightweight responsive navigation bar for product interfaces.
- [Sidebar](./sidebar.md): A compact, scannable way to move around a larger product.
- [Tabs](./tabs.md): Switch between related views without losing your place.
- [Pagination](./pagination.md): Move through long lists with a clear sense of progress.
