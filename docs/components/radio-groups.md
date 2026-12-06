# Radio groups

A clear set of mutually exclusive choices.

| | |
| --- | --- |
| Slug | `radio-groups` |
| Category | Forms |
| Kind | `radio` |
| Tags | choice, form, control |
| Live preview | `/components/radio-groups` |

## When to use

Choosing exactly one option from a small, visible set.

- **Avoid:** More than about 6 options, which fit a select better.
- **Tip:** Group with `<fieldset>` and `<legend>`; arrow keys should move the selection.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Radiogroups() {
  return (
    <fieldset className="grid max-w-sm gap-2"><legend className="mb-2 text-sm text-zinc-300">Plan cadence</legend><label className="flex items-center gap-2 rounded-lg border border-zinc-700 p-3 text-sm text-zinc-300"><input type="radio" name="plan" defaultChecked />Monthly</label><label className="flex items-center gap-2 rounded-lg border border-zinc-700 p-3 text-sm text-zinc-300"><input type="radio" name="plan" />Yearly</label></fieldset>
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
