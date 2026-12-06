# Skeleton loaders

Preserve layout while content arrives without a jarring shift.

| | |
| --- | --- |
| Slug | `skeleton-loaders` |
| Category | Animations |
| Kind | `skeleton` |
| Tags | loading, placeholder, motion |
| Live preview | `/components/skeleton-loaders` |

## When to use

Reserving layout space while content loads so the page does not jump.

- **Avoid:** Skeletons that do not match the final layout.
- **Tip:** Set `aria-busy="true"` on the region and remove the skeleton when data arrives.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Skeletonloaders() {
  return (
    <div className="flex max-w-sm animate-pulse items-center gap-3 rounded-xl border border-zinc-800 p-4"><span className="size-10 rounded-full bg-zinc-800" /><span className="grid flex-1 gap-2"><i className="h-3 w-2/3 rounded bg-zinc-800" /><i className="h-2 w-1/2 rounded bg-zinc-800" /></span></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role="status"`.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Animated buttons](./animated-buttons.md): Subtle motion that makes a familiar interaction feel delightful.
- [Hover effects](./hover-effects.md): A little depth and response when a card catches the cursor.
- [Loading animations](./loading-animations.md): A calm, lightweight indicator while something is on its way.
- [Gradient effects](./gradient-effects.md): A soft, shifting color accent without the visual noise.
