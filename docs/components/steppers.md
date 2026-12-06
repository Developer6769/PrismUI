# Steppers

A calm guide through a multi-step process.

| | |
| --- | --- |
| Slug | `steppers` |
| Category | Navigation |
| Kind | `stepper` |
| Tags | steps, progress, workflow |
| Live preview | `/components/steppers` |

## When to use

Showing progress through a known multi-step flow such as checkout or onboarding.

- **Avoid:** Flows with branching or an unknown number of steps.
- **Tip:** Announce the current step ("Step 2 of 4") in text, not only by color.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Steppers() {
  return (
    <ol className="flex max-w-md items-center"><li className="flex flex-1 items-center text-violet-300"><span className="grid size-7 place-items-center rounded-full border border-violet-400">1</span><span className="mx-2 h-px flex-1 bg-violet-400" /><small>Details</small></li><li className="flex items-center text-zinc-500"><span className="grid size-7 place-items-center rounded-full border border-zinc-700">2</span><small className="ml-2">Review</small></li></ol>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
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
