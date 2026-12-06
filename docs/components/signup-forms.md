# Signup forms

A low-friction first step for your next new user.

| | |
| --- | --- |
| Slug | `signup-forms` |
| Category | Forms |
| Kind | `signup` |
| Tags | register, create account, authentication |
| Live preview | `/components/signup-forms` |

## When to use

A short first step to create an account.

- **Avoid:** Asking for anything you do not need yet.
- **Tip:** Use `autocomplete="new-password"` and show password rules before the person submits.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Signupforms() {
  return (
    <form className="grid max-w-sm gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="text-xl font-medium text-white">Create your account</h2>
      <p className="text-sm text-zinc-400">Start building something wonderful.</p>
      <input required placeholder="Full name" className="h-10 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-sm text-white placeholder:text-zinc-500" />
      <input required type="email" placeholder="Work email" className="h-10 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-sm text-white placeholder:text-zinc-500" />
      <button className="mt-1 rounded-lg bg-violet-300 py-2.5 text-sm font-medium text-zinc-950">Create account</button>
    </form>
  );
}
```

## Structure and accessibility

- Elements used: `form`, `input`, `button`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Every control needs a programmatically associated `<label>`; announce errors with `role="alert"` or `aria-describedby`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Login forms](./login-forms.md): A welcoming sign-in experience with all the essentials.
- [Search bars](./search-bars.md): Find what you need with a clear, keyboard-friendly search.
- [Checkboxes](./checkboxes.md): Straightforward selection controls for forms and settings.
- [Toggles](./toggles.md): A tactile on/off switch for preferences that take effect instantly.
