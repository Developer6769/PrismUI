# Accordions

Expandable content that keeps longer pages easy to scan.

| | |
| --- | --- |
| Slug | `accordions` |
| Category | Overlays |
| Kind | `accordion` |
| Tags | disclosure, content, details |
| Live preview | `/components/accordions` |

## When to use

Progressively revealing secondary content such as FAQs.

- **Avoid:** Hiding content most visitors need.
- **Tip:** Built on `<details>`/`<summary>` or buttons with `aria-expanded`; keep headings in the right order.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Accordions() {
  return (
    <div className="grid max-w-xl gap-2"><details open className="rounded-lg border border-zinc-800 bg-zinc-900 p-4"><summary className="cursor-pointer text-sm text-white">Can I customize the components?</summary><p className="mt-3 text-sm leading-6 text-zinc-400">Absolutely. Every component is a starting point for your own design system.</p></details><details className="rounded-lg border border-zinc-800 bg-zinc-900 p-4"><summary className="cursor-pointer text-sm text-white">Do I need extra dependencies?</summary><p className="mt-3 text-sm leading-6 text-zinc-400">No, the examples use familiar React and CSS patterns.</p></details></div>
  );
}
```

## Structure and accessibility

- Elements used: `details`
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
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
