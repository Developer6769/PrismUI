# Validation states

Helpful inline feedback that makes correcting a field straightforward.

| | |
| --- | --- |
| Slug | `validation-states` |
| Category | Forms |
| Kind | `validation` |
| Tags | error, feedback, form |
| Live preview | `/components/validation-states` |

## When to use

Showing inline success, warning and error feedback next to the field.

- **Avoid:** Validating before the person has finished typing.
- **Tip:** Connect messages with `aria-describedby` and set `aria-invalid` on failing fields.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Validationstates() {
  return (
    <label className="grid max-w-xs gap-2 text-sm text-zinc-300">Email address<input type="email" aria-invalid="true" aria-describedby="email-error" className="h-10 rounded-lg border border-red-500 bg-zinc-900 px-3 text-sm text-white" /><small id="email-error" className="text-xs text-red-300">Please enter a complete email address.</small></label>
  );
}
```

## Structure and accessibility

- Elements used: `input`
- ARIA roles: none
- ARIA attributes: `aria-invalid`, `aria-describedby`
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
