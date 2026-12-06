# Tabs

Switch between related views without losing your place.

| | |
| --- | --- |
| Slug | `tabs` |
| Category | Navigation |
| Kind | `tabs` |
| Tags | toggle, navigation, content |
| Live preview | `/components/tabs` |

## When to use

Switching between peer views of the same content without leaving the page.

- **Avoid:** Using tabs for steps in a sequence (use a stepper).
- **Tip:** Implement the tab pattern: `role="tablist"`, arrow-key movement, and panels linked with `aria-controls`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Tabs() {
  return (
    <div role="tablist" aria-label="Project views" className="flex gap-1 border-b border-zinc-800">
      <button role="tab" aria-selected="true" className="border-b-2 border-violet-300 px-3 py-2 text-sm text-white">Overview</button>
      <button role="tab" aria-selected="false" className="px-3 py-2 text-sm text-zinc-500">Activity</button>
      <button role="tab" aria-selected="false" className="px-3 py-2 text-sm text-zinc-500">Settings</button>
    </div>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: `tablist`, `tab`
- ARIA attributes: `aria-label`, `aria-selected`
- Guidance: Wrap link groups in `<nav aria-label="…">` and use `aria-current` on the active item.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Navbar](./navbar.md): A lightweight responsive navigation bar for product interfaces.
- [Sidebar](./sidebar.md): A compact, scannable way to move around a larger product.
- [Breadcrumbs](./breadcrumbs.md): Show people exactly where they are in a nested journey.
- [Pagination](./pagination.md): Move through long lists with a clear sense of progress.
