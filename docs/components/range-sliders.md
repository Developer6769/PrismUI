# Range sliders

Choose a value along a tactile, adjustable scale.

| | |
| --- | --- |
| Slug | `range-sliders` |
| Category | Forms |
| Kind | `range` |
| Tags | range, slider, input |
| Live preview | `/components/range-sliders` |

## When to use

Picking a value on a continuous or stepped scale, like volume or price.

- **Avoid:** Needing an exact number without also showing it or allowing typing.
- **Tip:** Show the current value as text and keep a visible label tied to the input.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Rangesliders() {
  return (
    <label className="grid max-w-sm gap-3 text-sm text-zinc-300">Team size <input type="range" min="2" max="24" defaultValue="12" className="accent-violet-400" /><span className="text-xs text-zinc-500">12 people</span></label>
  );
}
```

## Structure and accessibility

- Elements used: `input`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Every control needs a programmatically associated `<label>`; announce errors with `role="alert"` or `aria-describedby`.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Login forms](./login-forms.md): A welcoming sign-in experience with all the essentials.
- [Signup forms](./signup-forms.md): A low-friction first step for your next new user.
- [Search bars](./search-bars.md): Find what you need with a clear, keyboard-friendly search.
- [Checkboxes](./checkboxes.md): Straightforward selection controls for forms and settings.
