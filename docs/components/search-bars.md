# Search bars

Find what you need with a clear, keyboard-friendly search.

| | |
| --- | --- |
| Slug | `search-bars` |
| Category | Forms |
| Kind | `search` |
| Tags | query, filter, input |
| Live preview | `/components/search-bars` |

## When to use

Finding items in a known set: a library, a docs site, a list.

- **Avoid:** Searching on every keystroke against a slow backend without debouncing.
- **Tip:** Label the field (`aria-label` if no visible label) and support Enter to submit and Escape to clear.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Searchbars() {
  return (
    <label className="flex max-w-md items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-zinc-400 focus-within:border-violet-400">
      <span aria-hidden="true">⌕</span>
      <input type="search" placeholder="Search anything..." className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" />
    </label>
  );
}
```

## Structure and accessibility

- Elements used: `input`
- ARIA roles: none
- ARIA attributes: `aria-hidden`
- Guidance: Every control needs a programmatically associated `<label>`; announce errors with `role="alert"` or `aria-describedby`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Login forms](./login-forms.md): A welcoming sign-in experience with all the essentials.
- [Signup forms](./signup-forms.md): A low-friction first step for your next new user.
- [Checkboxes](./checkboxes.md): Straightforward selection controls for forms and settings.
- [Toggles](./toggles.md): A tactile on/off switch for preferences that take effect instantly.
