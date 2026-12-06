# Textareas

Comfortable multiline fields for notes and longer responses.

| | |
| --- | --- |
| Slug | `textareas` |
| Category | Forms |
| Kind | `textarea` |
| Tags | message, multiline, form |
| Live preview | `/components/textareas` |

## When to use

Longer free-form text such as messages and notes.

- **Avoid:** Fixed heights that hide what was typed.
- **Tip:** Show a character counter only when there is a real limit, and announce it politely.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Textareas() {
  return (
    <label className="grid max-w-sm gap-2 text-sm text-zinc-300">Project notes<textarea rows={4} placeholder="What should the team know?" className="rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm text-white placeholder:text-zinc-500" /><small className="text-xs text-zinc-500">Share context with everyone on the project.</small></label>
  );
}
```

## Structure and accessibility

- Elements used: `textarea`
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
