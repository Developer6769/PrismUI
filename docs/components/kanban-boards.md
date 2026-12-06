# Kanban boards

Keep work moving with a clear, flexible board of tasks.

| | |
| --- | --- |
| Slug | `kanban-boards` |
| Category | Dashboard |
| Kind | `kanban` |
| Tags | tasks, workflow, projects |
| Live preview | `/components/kanban-boards` |

## When to use

Tracking work across stages such as To do, In progress, Done.

- **Avoid:** Drag-and-drop as the only way to move a card.
- **Tip:** Provide a keyboard path to change a card's column; the example shows layout, not drag logic.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Kanbanboards() {
  return (
    <div className="grid max-w-3xl grid-cols-3 gap-3"><section className="rounded-lg bg-zinc-900 p-3"><h3 className="mb-3 text-xs tracking-widest text-zinc-400">TO DO</h3><article className="mb-2 rounded-md border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200">Outline project brief</article><article className="rounded-md border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200">Review references</article></section><section className="rounded-lg bg-zinc-900 p-3"><h3 className="mb-3 text-xs tracking-widest text-zinc-400">IN PROGRESS</h3><article className="rounded-md border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200">Build first concept</article></section><section className="rounded-lg bg-zinc-900 p-3"><h3 className="mb-3 text-xs tracking-widest text-zinc-400">DONE</h3><article className="rounded-md border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200">Kickoff meeting</article></section></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Statistics cards](./statistics-cards.md): Make the numbers that matter easy to scan at a glance.
- [Charts](./charts.md): An understated area chart for trends that tell a story.
- [Activity feeds](./activity-feeds.md): A useful timeline of the small things moving your team forward.
- [Data tables](./data-tables.md): Bring rows of real-world information into clear focus.
