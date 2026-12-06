# Charts

An understated area chart for trends that tell a story.

| | |
| --- | --- |
| Slug | `charts` |
| Category | Dashboard |
| Kind | `chart` |
| Tags | analytics, graph, data |
| Live preview | `/components/charts` |

## When to use

Showing how one measure changes over time.

- **Avoid:** Decorative charts with no axis or labels.
- **Tip:** Give the SVG `role="img"` and an `aria-label` summarising the trend, and offer the data as a table when precision matters.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Charts() {
  return (
    <section className="max-w-xl rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <style>{".prism-chart-wave { transform-box: fill-box; transform-origin: center bottom; animation: prism-chart-wave 4.2s ease-in-out infinite alternate; } @keyframes prism-chart-wave { from { transform: scaleY(.72); } to { transform: scaleY(1.16); } } @media (prefers-reduced-motion: reduce) { .prism-chart-wave { animation: none; transform: none; } }"}</style>
      <p className="text-xs tracking-widest text-zinc-500">REVENUE OVER TIME</p><strong className="mt-2 block text-2xl text-white">$24,680</strong>
      <svg viewBox="0 0 480 150" className="mt-5 w-full text-violet-300" role="img" aria-label="Revenue fluctuating over time"><g className="prism-chart-wave"><path d="M0 122 C32 112 50 78 82 88 S130 124 168 96 S215 36 252 58 S310 111 345 74 S405 35 480 22" fill="none" stroke="currentColor" strokeWidth="3" /></g></svg>
    </section>
  );
}
```

## Structure and accessibility

- Elements used: `svg`
- ARIA roles: `img`
- ARIA attributes: `aria-label`
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Statistics cards](./statistics-cards.md): Make the numbers that matter easy to scan at a glance.
- [Activity feeds](./activity-feeds.md): A useful timeline of the small things moving your team forward.
- [Data tables](./data-tables.md): Bring rows of real-world information into clear focus.
- [Progress bars](./progress-bars.md): Show momentum with clear, unobtrusive progress indicators.
