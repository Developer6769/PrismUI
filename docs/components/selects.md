# Selects

A compact choice control for short, familiar option lists.

| | |
| --- | --- |
| Slug | `selects` |
| Category | Basic |
| Kind | `select` |
| Tags | dropdown, choice, form |
| Live preview | `/components/selects` |

## When to use

Choosing one option from a short, familiar list (about 3 to 12 items).

- **Avoid:** Long searchable lists (use a command menu or combobox) or two options (use radios or a toggle).
- **Tip:** The native `<select>` already works with keyboards and screen readers; keep it that way.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Selects() {
  return (
    <label className="grid max-w-xs gap-2 text-sm text-zinc-300">Workspace<select className="h-10 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-zinc-100"><option>Northstar Studio</option><option>Common Ground</option></select></label>
  );
}
```

## Structure and accessibility

- Elements used: `select`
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
