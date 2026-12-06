# Modals

A focused layer for decisions that deserve the full attention.

| | |
| --- | --- |
| Slug | `modals` |
| Category | Overlays |
| Kind | `modal` |
| Tags | dialog, overlay, focus |
| Live preview | `/components/modals` |

## When to use

A focused task that must be finished or dismissed before continuing.

- **Avoid:** Showing information that could live in the page.
- **Tip:** Trap focus, close on Escape, return focus to the trigger, and label with `aria-labelledby`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Modals() {
  return (
    <section role="dialog" aria-labelledby="dialog-title" className="max-w-sm rounded-xl border border-zinc-700 bg-zinc-900 p-6 shadow-2xl">
      <p className="text-xs uppercase tracking-widest text-violet-300">Quick note</p>
      <h2 id="dialog-title" className="mt-3 text-xl font-medium text-white">Share a thought</h2>
      <textarea placeholder="What’s on your mind?" className="mt-4 min-h-24 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-white placeholder:text-zinc-500" />
      <button className="mt-3 rounded-lg bg-violet-300 px-4 py-2 text-sm font-medium text-zinc-950">Save note</button>
    </section>
  );
}
```

## Structure and accessibility

- Elements used: `textarea`, `button`
- ARIA roles: `dialog`
- ARIA attributes: `aria-labelledby`
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Dialogs](./dialogs.md): Ask for confirmation with a clear, deliberate prompt.
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
- [Toast notifications](./toast-notifications.md): Brief, reassuring feedback for actions across your product.
