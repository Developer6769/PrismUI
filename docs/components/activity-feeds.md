# Activity feeds

A useful timeline of the small things moving your team forward.

| | |
| --- | --- |
| Slug | `activity-feeds` |
| Category | Dashboard |
| Kind | `activity` |
| Tags | timeline, updates, dashboard |
| Live preview | `/components/activity-feeds` |

## When to use

A chronological list of what happened and who did it.

- **Avoid:** Infinite feeds without a way to filter or jump.
- **Tip:** Use an ordered list and relative times with the exact time in a `title` or `<time>`.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Activityfeeds() {
  return (
    <ol className="grid max-w-md divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-zinc-900 px-4">
      <li className="flex items-center gap-3 py-4"><span className="grid size-8 place-items-center rounded-full bg-orange-200 text-xs text-zinc-900">AK</span><span className="text-sm text-white">Avery added a comment<small className="mt-1 block text-xs text-zinc-500">Homepage refresh · 8 min ago</small></span></li>
      <li className="flex items-center gap-3 py-4"><span className="grid size-8 place-items-center rounded-full bg-sky-200 text-xs text-zinc-900">SL</span><span className="text-sm text-white">New project created<small className="mt-1 block text-xs text-zinc-500">Brand exploration · 2 hours ago</small></span></li>
    </ol>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `orange` / `sky` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Statistics cards](./statistics-cards.md): Make the numbers that matter easy to scan at a glance.
- [Charts](./charts.md): An understated area chart for trends that tell a story.
- [Data tables](./data-tables.md): Bring rows of real-world information into clear focus.
- [Progress bars](./progress-bars.md): Show momentum with clear, unobtrusive progress indicators.
