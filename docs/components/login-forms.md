# Login forms

A welcoming sign-in experience with all the essentials.

| | |
| --- | --- |
| Slug | `login-forms` |
| Category | Forms |
| Kind | `login` |
| Tags | authentication, email, password |
| Live preview | `/components/login-forms` |

## When to use

Signing returning users in with email and password.

- **Avoid:** Hiding the error reason; say what failed without revealing whether an account exists.
- **Tip:** Set `autocomplete="email"` and `"current-password"` so password managers work.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Loginforms() {
  return (
    <form className="grid max-w-sm gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="text-xl font-medium text-white">Welcome back</h2>
      <p className="text-sm text-zinc-400">Sign in to pick up where you left off.</p>
      <input required type="email" placeholder="Work email" className="h-10 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-sm text-white placeholder:text-zinc-500" />
      <input required type="password" placeholder="Password" className="h-10 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-sm text-white placeholder:text-zinc-500" />
      <button className="mt-1 rounded-lg bg-violet-300 py-2.5 text-sm font-medium text-zinc-950">Sign in</button>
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

- [Signup forms](./signup-forms.md): A low-friction first step for your next new user.
- [Search bars](./search-bars.md): Find what you need with a clear, keyboard-friendly search.
- [Checkboxes](./checkboxes.md): Straightforward selection controls for forms and settings.
- [Toggles](./toggles.md): A tactile on/off switch for preferences that take effect instantly.
