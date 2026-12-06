# File uploads

A friendly drop zone for selecting and reviewing files.

| | |
| --- | --- |
| Slug | `file-uploads` |
| Category | Forms |
| Kind | `upload` |
| Tags | file, dropzone, input |
| Live preview | `/components/file-uploads` |

## When to use

Letting people attach files via drop zone or file picker.

- **Avoid:** Accepting files without stating limits (type, size) up front.
- **Tip:** Keep the real `<input type="file">` reachable by keyboard; the drop zone must not be the only way.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Fileuploads() {
  return (
    <button type="button" className="grid min-h-32 w-full max-w-sm place-items-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900 p-5 text-center text-zinc-300"><span className="text-2xl text-violet-300">↗</span><strong className="mt-2 text-sm">Drop files here</strong><small className="mt-1 text-xs text-zinc-500">or click to browse</small></button>
  );
}
```

## Structure and accessibility

- Elements used: `button`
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
