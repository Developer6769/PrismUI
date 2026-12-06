# Animated buttons

Subtle motion that makes a familiar interaction feel delightful.

| | |
| --- | --- |
| Slug | `animated-buttons` |
| Category | Animations |
| Kind | `animated-button` |
| Tags | motion, hover, button |
| Live preview | `/components/animated-buttons` |

## When to use

Adding feedback to primary actions with small motion.

- **Avoid:** Motion that delays the action or never stops.
- **Tip:** Wrap decorative animation in `motion-reduce:` variants.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Animatedbuttons() {
  return (
    <button className="group inline-flex items-center gap-2 rounded-full bg-violet-300 px-5 py-3 text-sm font-medium text-zinc-950 transition hover:-translate-y-0.5 hover:bg-violet-200">
      <span>Let’s build something</span><span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
    </button>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role="status"`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Hover effects](./hover-effects.md): A little depth and response when a card catches the cursor.
- [Loading animations](./loading-animations.md): A calm, lightweight indicator while something is on its way.
- [Gradient effects](./gradient-effects.md): A soft, shifting color accent without the visual noise.
- [Background animations](./background-animations.md): A slow-moving ambient glow for moments that need a little magic.
