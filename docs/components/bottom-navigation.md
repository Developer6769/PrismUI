# Bottom navigation

A compact set of destinations for focused app layouts.

| | |
| --- | --- |
| Slug | `bottom-navigation` |
| Category | Navigation |
| Kind | `bottom-nav` |
| Tags | menu, mobile, navigation |
| Live preview | `/components/bottom-navigation` |

## When to use

Primary destinations in mobile-first apps, reachable with the thumb.

- **Avoid:** More than 5 destinations or desktop-only layouts.
- **Tip:** Give each icon a text label and mark the active destination with `aria-current`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Bottomnavigation() {
  return (
    <nav aria-label="Primary navigation" className="flex max-w-lg items-center justify-around rounded-xl border border-zinc-800 bg-zinc-900 p-3 text-xs text-zinc-400"><a href="/overview" className="grid justify-items-center gap-1 text-violet-300">◈<span>Overview</span></a><a href="/projects" className="grid justify-items-center gap-1">▦<span>Projects</span></a><a href="/updates" className="grid justify-items-center gap-1">◉<span>Updates</span></a><a href="/settings" className="grid justify-items-center gap-1">⚙<span>Settings</span></a></nav>
  );
}
```

## Structure and accessibility

- Elements used: `nav`, `a`
- ARIA roles: none
- ARIA attributes: `aria-label`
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
