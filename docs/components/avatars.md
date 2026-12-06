# Avatars

A simple way to put a face to a name, from solo to stacked.

| | |
| --- | --- |
| Slug | `avatars` |
| Category | Basic |
| Kind | `avatar` |
| Tags | profile, user, image |
| Live preview | `/components/avatars` |

## When to use

Representing a person or account, from a single face to an overlapping stack with a +N overflow.

- **Avoid:** Showing initials only when a profile photo is available.
- **Tip:** Give image avatars an `alt` with the person's name; keep initials avatars readable at the smallest size.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Avatars() {
  return (
    <div className="flex -space-x-2" aria-label="Project members">
      <span className="grid size-9 place-items-center rounded-full border-2 border-zinc-950 bg-violet-200 text-xs font-medium text-zinc-800">JM</span>
      <span className="grid size-9 place-items-center rounded-full border-2 border-zinc-950 bg-orange-200 text-xs font-medium text-zinc-800">AK</span>
      <span className="grid size-9 place-items-center rounded-full border-2 border-zinc-950 bg-sky-200 text-xs font-medium text-zinc-800">SL</span>
      <span className="grid size-9 place-items-center rounded-full border-2 border-zinc-950 bg-zinc-800 text-xs text-zinc-300">+3</span>
    </div>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: `aria-label`
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` / `orange` / `sky` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Buttons](./buttons.md): A considered collection of button styles for every action and state.
- [Badges](./badges.md): Small status indicators with just the right amount of personality.
- [Cards](./cards.md): Flexible containers for bringing related content together.
- [Inputs](./inputs.md): Accessible text fields with labels, hints, and validation states.
