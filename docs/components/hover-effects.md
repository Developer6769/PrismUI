# Hover effects

A little depth and response when a card catches the cursor.

| | |
| --- | --- |
| Slug | `hover-effects` |
| Category | Animations |
| Kind | `hover` |
| Tags | motion, card, interaction |
| Live preview | `/components/hover-effects` |

## When to use

Giving interactive cards and links a sense of depth on hover.

- **Avoid:** Hover as the only way to reveal important content.
- **Tip:** Mirror hover styles on `:focus-visible` so keyboard users see them too.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Hovereffects() {
  return (
    <article className="group max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-xl">
      <p className="text-xs uppercase tracking-widest text-zinc-500">A little inspiration</p>
      <h2 className="mt-8 font-serif text-3xl text-white">Make room for<br />the unexpected.</h2>
      <a href="/collection" className="mt-7 inline-flex items-center gap-2 text-sm text-violet-300">Explore the collection <span className="transition-transform group-hover:translate-x-1">→</span></a>
    </article>
  );
}
```

## Structure and accessibility

- Elements used: `a`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role="status"`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Animated buttons](./animated-buttons.md): Subtle motion that makes a familiar interaction feel delightful.
- [Loading animations](./loading-animations.md): A calm, lightweight indicator while something is on its way.
- [Gradient effects](./gradient-effects.md): A soft, shifting color accent without the visual noise.
- [Background animations](./background-animations.md): A slow-moving ambient glow for moments that need a little magic.
