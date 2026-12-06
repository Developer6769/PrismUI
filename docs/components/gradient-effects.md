# Gradient effects

A soft, shifting color accent without the visual noise.

| | |
| --- | --- |
| Slug | `gradient-effects` |
| Category | Animations |
| Kind | `gradient` |
| Tags | color, motion, background |
| Live preview | `/components/gradient-effects` |

## When to use

Adding color and depth to hero areas and feature panels.

- **Avoid:** Placing text where gradient contrast drops below 4.5:1.
- **Tip:** Test text contrast at the lightest part of the gradient.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Gradienteffects() {
  return (
    <div className="relative grid min-h-48 max-w-sm content-center overflow-hidden rounded-xl bg-gradient-to-br from-violet-300 via-fuchsia-200 to-orange-100 p-6 text-zinc-900">
      <span className="text-xs tracking-widest">COLOR STUDY 01</span>
      <strong className="mt-5 font-serif text-4xl leading-none">Quiet<br />confidence.</strong>
      <span className="absolute bottom-4 right-5 text-xs">IRIS · 04 / 08</span>
    </div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role="status"`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` / `orange` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Animated buttons](./animated-buttons.md): Subtle motion that makes a familiar interaction feel delightful.
- [Hover effects](./hover-effects.md): A little depth and response when a card catches the cursor.
- [Loading animations](./loading-animations.md): A calm, lightweight indicator while something is on its way.
- [Background animations](./background-animations.md): A slow-moving ambient glow for moments that need a little magic.
