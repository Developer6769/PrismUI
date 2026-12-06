# Toggles

A tactile on/off switch for preferences that take effect instantly.

| | |
| --- | --- |
| Slug | `toggles` |
| Category | Forms |
| Kind | `toggle` |
| Tags | switch, settings, control |
| Live preview | `/components/toggles` |

## When to use

Settings that apply instantly, such as notifications on or off.

- **Avoid:** Toggles inside forms that need a Save button.
- **Tip:** Expose it as a switch (`role="switch"` and `aria-checked`) and name what it controls.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Toggles() {
  return (
    <label className="flex max-w-sm items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-100">
      <span>Weekly digest<small className="mt-1 block text-xs text-zinc-500">A thoughtful summary, every Monday.</small></span>
      <input type="checkbox" role="switch" defaultChecked className="size-4 accent-violet-400" />
    </label>
  );
}
```

## Structure and accessibility

- Elements used: `input`
- ARIA roles: `switch`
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
