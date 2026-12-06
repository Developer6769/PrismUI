# Badges

Small status indicators with just the right amount of personality.

| | |
| --- | --- |
| Slug | `badges` |
| Category | Basic |
| Kind | `badge` |
| Tags | label, status, pill |
| Live preview | `/components/badges` |

## When to use

Short, read-only status or category labels such as "New" or "Draft".

- **Avoid:** Making badges clickable or packing sentences into them.
- **Tip:** Never rely on color alone: pair the color with a word.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Badges() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900 bg-emerald-950/60 px-3 py-1.5 text-xs text-emerald-300">
      <span className="size-1.5 rounded-full bg-emerald-400" />
      All systems operational
    </span>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `emerald` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Buttons](./buttons.md): A considered collection of button styles for every action and state.
- [Avatars](./avatars.md): A simple way to put a face to a name, from solo to stacked.
- [Cards](./cards.md): Flexible containers for bringing related content together.
- [Inputs](./inputs.md): Accessible text fields with labels, hints, and validation states.
