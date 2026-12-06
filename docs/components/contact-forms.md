# Contact forms

A friendly, focused way to help people get in touch.

| | |
| --- | --- |
| Slug | `contact-forms` |
| Category | Forms |
| Kind | `contact-form` |
| Tags | message, email, support |
| Live preview | `/components/contact-forms` |

## When to use

Letting visitors send a message with a few fields.

- **Avoid:** Long forms; every extra field lowers completion.
- **Tip:** Confirm success on the page, and keep the entered text if sending fails.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Contactforms() {
  return (
    <form className="grid max-w-md gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <h2 className="text-lg font-medium text-white">Send us a note.</h2>
      <label className="grid gap-2 text-sm text-zinc-300">Your email<input required type="email" placeholder="you@company.com" className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-white" /></label>
      <label className="grid gap-2 text-sm text-zinc-300">Message<textarea required rows={4} placeholder="How can we help?" className="rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-white" /></label>
      <button className="rounded-lg bg-violet-300 px-4 py-2.5 text-sm font-medium text-zinc-950">Send message</button>
    </form>
  );
}
```

## Structure and accessibility

- Elements used: `form`, `input`, `textarea`, `button`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Every control needs a programmatically associated `<label>`; announce errors with `role="alert"` or `aria-describedby`.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Login forms](./login-forms.md): A welcoming sign-in experience with all the essentials.
- [Signup forms](./signup-forms.md): A low-friction first step for your next new user.
- [Search bars](./search-bars.md): Find what you need with a clear, keyboard-friendly search.
- [Checkboxes](./checkboxes.md): Straightforward selection controls for forms and settings.
