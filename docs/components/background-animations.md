# Background animations

A slow-moving ambient glow for moments that need a little magic.

| | |
| --- | --- |
| Slug | `background-animations` |
| Category | Animations |
| Kind | `background` |
| Tags | ambient, motion, glow |
| Live preview | `/components/background-animations` |

## When to use

Subtle ambient motion behind hero content.

- **Avoid:** Strong movement behind readable text.
- **Tip:** Mark it `aria-hidden`, keep it slow, and disable it under `prefers-reduced-motion`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Backgroundanimations() {
  return (
    <div className="relative isolate grid min-h-48 max-w-md content-center overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-6">
      <span className="absolute -right-10 -top-20 -z-10 size-56 rounded-full bg-violet-500/30 blur-3xl" />
      <p className="text-xs tracking-widest text-violet-200">A MOMENT OF CALM</p>
      <strong className="mt-4 font-serif text-3xl leading-tight text-white">Take a breath.<br />Then make something.</strong>
      <span className="mt-3 text-xs text-zinc-400">A little space to think clearly.</span>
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

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Animated buttons](./animated-buttons.md): Subtle motion that makes a familiar interaction feel delightful.
- [Hover effects](./hover-effects.md): A little depth and response when a card catches the cursor.
- [Loading animations](./loading-animations.md): A calm, lightweight indicator while something is on its way.
- [Gradient effects](./gradient-effects.md): A soft, shifting color accent without the visual noise.
