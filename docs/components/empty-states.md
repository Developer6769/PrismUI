# Empty states

Turn a blank space into a clear, encouraging next step.

| | |
| --- | --- |
| Slug | `empty-states` |
| Category | Dashboard |
| Kind | `empty-state` |
| Tags | onboarding, zero data, guidance |
| Live preview | `/components/empty-states` |

## When to use

Explaining what a blank area is for and offering the first action.

- **Avoid:** Blaming the visitor or leaving it blank.
- **Tip:** One sentence of reassurance and one clear button.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Emptystates() {
  return (
    <section className="grid max-w-sm justify-items-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 p-8 text-center">
      <span className="grid size-11 place-items-center rounded-xl bg-violet-400/10 text-violet-300">▧</span>
      <h2 className="mt-4 text-base font-medium text-white">Nothing here just yet.</h2>
      <p className="mt-2 text-sm leading-5 text-zinc-400">Start a project to bring your next good idea to life.</p>
      <button className="mt-5 rounded-lg bg-violet-300 px-4 py-2 text-sm font-medium text-zinc-950">Create a project</button>
    </section>
  );
}
```

## Structure and accessibility

- Elements used: `button`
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
