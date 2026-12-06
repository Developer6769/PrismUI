# Buttons

A considered collection of button styles for every action and state.

| | |
| --- | --- |
| Slug | `buttons` |
| Category | Basic |
| Kind | `button` |
| Tags | action, interactive, cta |
| Live preview | `/components/buttons` |

## When to use

Any action a person triggers: submit, continue, create. One primary button per view; use secondary or ghost for the rest.

- **Avoid:** Using a button for navigation to another page (use a link styled as a button) or stacking several primary buttons.
- **Tip:** Keep labels as verbs ("Save changes") and keep the visible focus ring.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Buttons() {
  return (
    <button className="inline-flex items-center gap-2 rounded-lg bg-violet-300 px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-violet-200">
      Get started <span aria-hidden="true">↗</span>
    </button>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: none
- ARIA attributes: `aria-hidden`
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Badges](./badges.md): Small status indicators with just the right amount of personality.
- [Avatars](./avatars.md): A simple way to put a face to a name, from solo to stacked.
- [Cards](./cards.md): Flexible containers for bringing related content together.
- [Inputs](./inputs.md): Accessible text fields with labels, hints, and validation states.
