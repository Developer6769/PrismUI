# Statistics cards

Make the numbers that matter easy to scan at a glance.

| | |
| --- | --- |
| Slug | `statistics-cards` |
| Category | Dashboard |
| Kind | `stats` |
| Tags | analytics, metrics, dashboard |
| Live preview | `/components/statistics-cards` |

## When to use

Surfacing a few key numbers with their change over time.

- **Avoid:** Numbers without a time range or unit.
- **Tip:** Show the trend in text ("+12.8%") as well as color.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Statisticscards() {
  return (
    <article className="grid max-w-xs gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <span className="text-xs tracking-widest text-zinc-500">TOTAL REVENUE</span>
      <strong className="text-3xl font-medium tracking-tight text-white">$48,294</strong>
      <span className="text-xs text-emerald-300">↗ 12.8% <span className="text-zinc-500">vs last month</span></span>
    </article>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `emerald` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Charts](./charts.md): An understated area chart for trends that tell a story.
- [Activity feeds](./activity-feeds.md): A useful timeline of the small things moving your team forward.
- [Data tables](./data-tables.md): Bring rows of real-world information into clear focus.
- [Progress bars](./progress-bars.md): Show momentum with clear, unobtrusive progress indicators.
