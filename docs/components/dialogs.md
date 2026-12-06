# Dialogs

Ask for confirmation with a clear, deliberate prompt.

| | |
| --- | --- |
| Slug | `dialogs` |
| Category | Overlays |
| Kind | `dialog` |
| Tags | confirm, alert, overlay |
| Live preview | `/components/dialogs` |

## When to use

Confirming a consequential or destructive action.

- **Avoid:** Confirming harmless actions, which trains people to click through.
- **Tip:** Name the action on the confirm button ("Delete project") and make the safe choice the default focus.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Dialogs() {
  return (
    <section role="alertdialog" aria-labelledby="confirm-title" className="max-w-sm rounded-xl border border-zinc-700 bg-zinc-900 p-6">
      <h2 id="confirm-title" className="text-lg font-medium text-white">Remove this member?</h2>
      <p className="mt-2 text-sm text-zinc-400">They’ll lose access to this workspace.</p>
      <div className="mt-5 flex justify-end gap-2"><button className="rounded-lg border border-zinc-700 px-3 py-2 text-sm text-zinc-300">Cancel</button><button className="rounded-lg bg-red-500 px-3 py-2 text-sm text-white">Remove</button></div>
    </section>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: `alertdialog`
- ARIA attributes: `aria-labelledby`
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Modals](./modals.md): A focused layer for decisions that deserve the full attention.
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
- [Toast notifications](./toast-notifications.md): Brief, reassuring feedback for actions across your product.
