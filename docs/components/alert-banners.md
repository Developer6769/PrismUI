# Alert banners

High-visibility feedback that stays close to the action.

| | |
| --- | --- |
| Slug | `alert-banners` |
| Category | Overlays |
| Kind | `alert` |
| Tags | status, banner, feedback |
| Live preview | `/components/alert-banners` |

## When to use

Page-level messages about status, warnings or maintenance.

- **Avoid:** Stacking many banners or showing them permanently.
- **Tip:** Use `role="alert"` only for urgent messages; use `role="status"` for the rest.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Alertbanners() {
  return (
    <div role="alert" className="flex max-w-xl items-start gap-3 rounded-lg border border-amber-900/60 bg-amber-950/30 p-4 text-amber-100"><span aria-hidden="true">◉</span><span><strong className="text-sm">Maintenance window</strong><small className="mt-1 block text-xs text-amber-200/70">We’ll be making improvements Sunday at 02:00.</small></span></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: `alert`
- ARIA attributes: `aria-hidden`
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `amber` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Modals](./modals.md): A focused layer for decisions that deserve the full attention.
- [Dialogs](./dialogs.md): Ask for confirmation with a clear, deliberate prompt.
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
