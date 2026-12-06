# Checkboxes

Straightforward selection controls for forms and settings.

| | |
| --- | --- |
| Slug | `checkboxes` |
| Category | Forms |
| Kind | `checkbox` |
| Tags | select, form, control |
| Live preview | `/components/checkboxes` |

## When to use

Independent yes/no choices and multi-select lists, including consent.

- **Avoid:** Using a checkbox for an action that takes effect immediately (use a toggle).
- **Tip:** Wrap the control and its text in one `<label>` so the whole row is clickable.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Checkboxes() {
  return (
    <label className="flex items-start gap-3 text-sm text-zinc-200">
      <input type="checkbox" defaultChecked className="mt-0.5 size-4 accent-violet-400" />
      <span>Product updates<small className="mt-1 block text-xs text-zinc-500">News, releases, and a little inspiration.</small></span>
    </label>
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
- [Toggles](./toggles.md): A tactile on/off switch for preferences that take effect instantly.
