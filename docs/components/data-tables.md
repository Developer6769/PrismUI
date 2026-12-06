# Data tables

Bring rows of real-world information into clear focus.

| | |
| --- | --- |
| Slug | `data-tables` |
| Category | Dashboard |
| Kind | `table` |
| Tags | rows, columns, dashboard |
| Live preview | `/components/data-tables` |

## When to use

Comparing rows of structured data across several attributes.

- **Avoid:** Layouts that only need a list of a few items.
- **Tip:** Use real `<table>`, `<th scope>` and a caption; hide secondary columns on small screens, not the key one.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Datatables() {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
      <style>{".prism-data-table tbody tr { animation: prism-data-row-in .48s ease both; } .prism-data-table tbody tr:nth-child(2) { animation-delay: .14s; } @keyframes prism-data-row-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @media (prefers-reduced-motion: reduce) { .prism-data-table tbody tr { animation: none; } }"}</style>
      <table className="w-full table-fixed text-left text-xs text-zinc-300 prism-data-table"><caption className="sr-only">Projects and their current status</caption>
        <thead className="text-zinc-500"><tr><th scope="col" className="w-[42%] p-2">PROJECT</th><th scope="col" className="w-[28%] p-2">STATUS</th><th scope="col" className="w-[22%] p-2">UPDATED</th><th scope="col" aria-label="Actions" className="w-[8%] p-1" /></tr></thead>
        <tbody><tr className="border-t border-zinc-800"><td className="break-words p-2 text-white">Website refresh</td><td className="p-2"><span className="inline-flex max-w-full rounded-full bg-emerald-950 px-2 py-1 text-[10px] text-emerald-300">In progress</span></td><td className="break-words p-2 text-zinc-400">2 min ago</td><td className="p-1 text-center text-zinc-500">...</td></tr>
        <tr className="border-t border-zinc-800"><td className="break-words p-2 text-white">Brand exploration</td><td className="p-2"><span className="inline-flex max-w-full rounded-full bg-violet-950 px-2 py-1 text-[10px] text-violet-300">In review</span></td><td className="break-words p-2 text-zinc-400">Yesterday</td><td className="p-1 text-center text-zinc-500">...</td></tr></tbody>
      </table>
    </div>
  );
}
```

## Structure and accessibility

- Elements used: `table`
- ARIA roles: none
- ARIA attributes: `aria-label`
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `emerald` / `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Statistics cards](./statistics-cards.md): Make the numbers that matter easy to scan at a glance.
- [Charts](./charts.md): An understated area chart for trends that tell a story.
- [Activity feeds](./activity-feeds.md): A useful timeline of the small things moving your team forward.
- [Progress bars](./progress-bars.md): Show momentum with clear, unobtrusive progress indicators.
