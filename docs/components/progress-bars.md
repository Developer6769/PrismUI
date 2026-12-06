# Progress bars

Show momentum with clear, unobtrusive progress indicators.

| | |
| --- | --- |
| Slug | `progress-bars` |
| Category | Dashboard |
| Kind | `progress` |
| Tags | progress, status, metric |
| Live preview | `/components/progress-bars` |

## When to use

Showing completion of a task or goal.

- **Avoid:** Indeterminate waits that deserve a spinner.
- **Tip:** Expose the value with `role="progressbar"` plus `aria-valuenow`, or print the percentage.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Progressbars() {
  return (
    <div className="grid max-w-sm gap-4"><span className="grid gap-2 text-sm text-zinc-300">Product launch<small className="h-2 overflow-hidden rounded-full bg-zinc-800"><i className="block h-full w-[68%] rounded-full bg-violet-400" /></small></span><span className="grid gap-2 text-sm text-zinc-300">Brand system<small className="h-2 overflow-hidden rounded-full bg-zinc-800"><i className="block h-full w-[92%] rounded-full bg-violet-400" /></small></span></div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Statistics cards](./statistics-cards.md): Make the numbers that matter easy to scan at a glance.
- [Charts](./charts.md): An understated area chart for trends that tell a story.
- [Activity feeds](./activity-feeds.md): A useful timeline of the small things moving your team forward.
- [Data tables](./data-tables.md): Bring rows of real-world information into clear focus.
