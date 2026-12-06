# Command menus

A keyboard-ready starting point for fast actions and navigation.

| | |
| --- | --- |
| Slug | `command-menus` |
| Category | Overlays |
| Kind | `command-menu` |
| Tags | search, actions, keyboard |
| Live preview | `/components/command-menus` |

## When to use

A keyboard-first launcher for jumping to pages and actions in large apps.

- **Avoid:** Small sites where plain navigation is enough.
- **Tip:** Open with Ctrl or Cmd K, keep focus in the input, and support arrow keys and Enter.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Commandmenus() {
  return (
    <details open className="max-w-md rounded-xl border border-zinc-700 bg-zinc-900 p-2 text-sm">
      <summary className="flex list-none items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-zinc-400"><span aria-hidden="true">⌕</span><span className="flex-1">Search commands...</span><kbd className="text-xs">ESC</kbd></summary>
      <p className="px-2 pt-3 text-[10px] tracking-widest text-zinc-500">SUGGESTED</p>
      <button className="mt-1 flex w-full items-center gap-3 rounded-lg bg-violet-950/50 px-3 py-2.5 text-left text-violet-100">Create a project <span className="ml-auto">↵</span></button>
      <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-zinc-300">Invite a teammate <span className="ml-auto">↵</span></button>
    </details>
  );
}
```

## Structure and accessibility

- Elements used: `details`, `button`
- ARIA roles: none
- ARIA attributes: `aria-hidden`
- Guidance: Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Modals](./modals.md): A focused layer for decisions that deserve the full attention.
- [Dialogs](./dialogs.md): Ask for confirmation with a clear, deliberate prompt.
- [Dropdowns](./dropdowns.md): A tidy menu for secondary actions and contextual choices.
- [Tooltips](./tooltips.md): Helpful context, right where it is needed and nowhere else.
