# Cards

Flexible containers for bringing related content together.

| | |
| --- | --- |
| Slug | `cards` |
| Category | Basic |
| Kind | `card` |
| Tags | container, surface, content |
| Live preview | `/components/cards` |

## When to use

Grouping related content (title, text, one action) into a scannable container.

- **Avoid:** Nesting cards inside cards or giving a card more than one primary action.
- **Tip:** Make the whole card or its heading the single link target to avoid duplicate tab stops.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Cards() {
  return (
    <article className="max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <p className="text-xs uppercase tracking-widest text-zinc-500">Your workspace</p>
      <h2 className="mt-5 text-xl font-medium tracking-tight text-white">Make room for good work.</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-400">Everything your team needs, in one thoughtful place.</p>
      <a href="/workspace" className="mt-5 inline-flex items-center gap-2 text-sm text-violet-300">Explore workspace <span aria-hidden="true">→</span></a>
    </article>
  );
}
```

## Structure and accessibility

- Elements used: `a`
- ARIA roles: none
- ARIA attributes: `aria-hidden`
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Buttons](./buttons.md): A considered collection of button styles for every action and state.
- [Badges](./badges.md): Small status indicators with just the right amount of personality.
- [Avatars](./avatars.md): A simple way to put a face to a name, from solo to stacked.
- [Inputs](./inputs.md): Accessible text fields with labels, hints, and validation states.
