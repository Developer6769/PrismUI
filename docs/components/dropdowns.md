# Dropdowns

A tidy menu for secondary actions and contextual choices.

| | |
| --- | --- |
| Slug | `dropdowns` |
| Category | Overlays |
| Kind | `dropdown` |
| Tags | menu, actions, popover |
| Live preview | `/components/dropdowns` |

## When to use

A menu of actions or links opened from a button.

- **Avoid:** Using it for choosing a form value (use a select).
- **Tip:** Use `aria-haspopup` and `aria-expanded`, support arrow keys, and close on Escape and outside click.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Dropdowns() {
  return (
    <details className="group relative w-48">
      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-200">More actions <span>⌄</span></summary>
      <div className="absolute left-0 right-0 top-full z-10 mt-1 grid rounded-lg border border-zinc-700 bg-zinc-900 p-1 shadow-xl">
        <button className="rounded px-2 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-800">Duplicate</button>
        <button className="rounded px-2 py-2 text-left text-sm text-zinc-300 hover:bg-zinc-800">Archive</button>
      </div>
    </details>
  );
}
```

## Structure and accessibility

- Elements used: `details`, `button`
- ARIA roles: none
- ARIA attributes: none
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Modals](./modals.md): A focused layer for decisions that deserve the full attention.
- [Dialogs](./dialogs.md): Ask for confirmation with a clear, deliberate prompt.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
- [Toast notifications](./toast-notifications.md): Brief, reassuring feedback for actions across your product.
