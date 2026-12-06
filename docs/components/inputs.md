# Inputs

Accessible text fields with labels, hints, and validation states.

| | |
| --- | --- |
| Slug | `inputs` |
| Category | Basic |
| Kind | `input` |
| Tags | field, text, form |
| Live preview | `/components/inputs` |

## When to use

Single-line text such as names, emails and search terms.

- **Avoid:** Placeholder text as the only label, or using it for long answers (use a textarea).
- **Tip:** Always render a real `<label>`, and associate hint and error text with `aria-describedby`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Inputs() {
  return (
    <label className="grid max-w-sm gap-2 text-sm text-zinc-200">
      Email address
      <input type="email" placeholder="you@company.com" className="h-10 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-400" />
      <span className="text-xs text-zinc-500">We’ll only use this to send your receipt.</span>
    </label>
  );
}
```

## Structure and accessibility

- Elements used: `input`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Buttons](./buttons.md): A considered collection of button styles for every action and state.
- [Badges](./badges.md): Small status indicators with just the right amount of personality.
- [Avatars](./avatars.md): A simple way to put a face to a name, from solo to stacked.
- [Cards](./cards.md): Flexible containers for bringing related content together.
