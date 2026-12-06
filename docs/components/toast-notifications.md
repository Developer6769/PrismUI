# Toast notifications

Brief, reassuring feedback for actions across your product.

| | |
| --- | --- |
| Slug | `toast-notifications` |
| Category | Overlays |
| Kind | `toast` |
| Tags | alert, feedback, notification |
| Live preview | `/components/toast-notifications` |

## When to use

Brief, non-blocking confirmation of something that just happened.

- **Avoid:** Errors that need action; keep those inline.
- **Tip:** Use `role="status"`, leave it visible long enough to read, and let people dismiss it.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Toastnotifications() {
  return (
    <div role="status" className="flex max-w-sm items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 p-3 shadow-xl">
      <span className="grid size-7 place-items-center rounded-lg bg-emerald-950 text-emerald-300">✓</span>
      <span className="flex-1 text-sm text-white">Changes saved<small className="mt-1 block text-xs text-zinc-400">Your work is up to date.</small></span>
      <button aria-label="Dismiss" className="text-zinc-500">×</button>
    </div>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: `status`
- ARIA attributes: `aria-label`
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `emerald` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Modals](./modals.md): A focused layer for decisions that deserve the full attention.
- [Dialogs](./dialogs.md): Ask for confirmation with a clear, deliberate prompt.
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
