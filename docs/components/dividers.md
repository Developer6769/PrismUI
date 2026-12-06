# Dividers

Quiet separators that give related content a clear boundary.

| | |
| --- | --- |
| Slug | `dividers` |
| Category | Basic |
| Kind | `divider` |
| Tags | separator, layout, line |
| Live preview | `/components/dividers` |

## When to use

A quiet boundary between groups of content, optionally with a label.

- **Avoid:** Using dividers to fix spacing problems or between every list item.
- **Tip:** Decorative lines should be `aria-hidden` or an `<hr>`; labelled dividers need real text.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Dividers() {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-zinc-500"><span>Personal details</span><span className="h-px flex-1 bg-zinc-800" /></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Buttons](./buttons.md): A considered collection of button styles for every action and state.
- [Badges](./badges.md): Small status indicators with just the right amount of personality.
- [Avatars](./avatars.md): A simple way to put a face to a name, from solo to stacked.
- [Cards](./cards.md): Flexible containers for bringing related content together.
