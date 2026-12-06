# Tooltips

Helpful context, right where it is needed and nowhere else.

| | |
| --- | --- |
| Slug | `tooltips` |
| Category | Overlays |
| Kind | `tooltip` |
| Tags | hint, hover, help |
| Live preview | `/components/tooltips` |

## When to use

Short, non-essential hints for icons or truncated text.

- **Avoid:** Putting essential information or interactive content in a tooltip.
- **Tip:** Show on focus as well as hover and link it with `aria-describedby`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Tooltips() {
  return (
    <button className="group relative rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200">
      Hover for context <span aria-hidden="true">ⓘ</span>
      <span role="tooltip" className="invisible absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-100 px-2 py-1.5 text-xs text-zinc-900 group-hover:visible">Your changes are saved automatically.</span>
    </button>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: `tooltip`
- ARIA attributes: `aria-hidden`
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Modals](./modals.md): A focused layer for decisions that deserve the full attention.
- [Dialogs](./dialogs.md): Ask for confirmation with a clear, deliberate prompt.
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Toast notifications](./toast-notifications.md): Brief, reassuring feedback for actions across your product.
