# Timelines

Present milestones and project history in readable sequence.

| | |
| --- | --- |
| Slug | `timelines` |
| Category | Dashboard |
| Kind | `timeline` |
| Tags | history, milestone, timeline |
| Live preview | `/components/timelines` |

## When to use

Showing ordered events or stages in a process.

- **Avoid:** Events without clear order or dates.
- **Tip:** Use an ordered list; mark completed and current steps in text.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Timelines() {
  return (
    <ol className="grid max-w-sm gap-5 border-l border-zinc-700 pl-5"><li><strong className="text-sm text-white">Brief approved</strong><small className="mt-1 block text-xs text-zinc-500">Monday, 10:24 AM</small></li><li><strong className="text-sm text-white">Concepts shared</strong><small className="mt-1 block text-xs text-zinc-500">Wednesday, 3:10 PM</small></li></ol>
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
