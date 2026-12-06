# Loading animations

A calm, lightweight indicator while something is on its way.

| | |
| --- | --- |
| Slug | `loading-animations` |
| Category | Animations |
| Kind | `loading` |
| Tags | spinner, progress, motion |
| Live preview | `/components/loading-animations` |

## When to use

Telling people something is in progress when a wait is unavoidable.

- **Avoid:** Spinners for waits under about 300 ms.
- **Tip:** Add `role="status"` with a text label such as "Loading".

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Loadinganimations() {
  return (
    <div role="status" className="flex items-center gap-3 text-sm text-zinc-400">
      <span className="size-5 animate-spin rounded-full border-2 border-zinc-700 border-t-violet-300" />
      <span>Finding your next idea...</span>
    </div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: `status`
- ARIA attributes: none
- Guidance: Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role="status"`.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Animated buttons](./animated-buttons.md): Subtle motion that makes a familiar interaction feel delightful.
- [Hover effects](./hover-effects.md): A little depth and response when a card catches the cursor.
- [Gradient effects](./gradient-effects.md): A soft, shifting color accent without the visual noise.
- [Background animations](./background-animations.md): A slow-moving ambient glow for moments that need a little magic.
