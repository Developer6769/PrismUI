# Marquee text

A gentle moving text ribbon for a touch of ambient motion.

| | |
| --- | --- |
| Slug | `marquee-text` |
| Category | Animations |
| Kind | `marquee` |
| Tags | motion, ticker, type |
| Live preview | `/components/marquee-text` |

## When to use

A short, repeating banner for announcements or brand words.

- **Avoid:** Carrying information people need to read; moving text is hard to read.
- **Tip:** Pause on hover and stop entirely for `prefers-reduced-motion`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Marqueetext() {
  return (
    <div className="overflow-hidden border-y border-zinc-800 py-4 text-xs tracking-[.2em] text-violet-200"><div className="flex w-max animate-[marquee_18s_linear_infinite] gap-8"><span>MAKE SOMETHING GOOD ✳ KEEP IT THOUGHTFUL ✳</span><span aria-hidden="true">MAKE SOMETHING GOOD ✳ KEEP IT THOUGHTFUL ✳</span></div></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: `aria-hidden`
- Guidance: Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role="status"`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Animated buttons](./animated-buttons.md): Subtle motion that makes a familiar interaction feel delightful.
- [Hover effects](./hover-effects.md): A little depth and response when a card catches the cursor.
- [Loading animations](./loading-animations.md): A calm, lightweight indicator while something is on its way.
- [Gradient effects](./gradient-effects.md): A soft, shifting color accent without the visual noise.
