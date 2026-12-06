# Date pickers

A clear date field that feels familiar and easy to scan.

| | |
| --- | --- |
| Slug | `date-pickers` |
| Category | Forms |
| Kind | `date` |
| Tags | date, calendar, input |
| Live preview | `/components/date-pickers` |

## When to use

Entering a calendar date with a familiar format.

- **Avoid:** Custom formats that differ from the visitor's locale.
- **Tip:** Allow typing as well as picking, and validate the typed value.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Datepickers() {
  return (
    <label className="grid max-w-xs gap-2 text-sm text-zinc-300">Due date<input type="date" className="h-10 rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100" /></label>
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
