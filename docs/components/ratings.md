# Ratings

A simple rating control for collecting quick, human feedback.

| | |
| --- | --- |
| Slug | `ratings` |
| Category | Basic |
| Kind | `rating` |
| Tags | stars, feedback, review |
| Live preview | `/components/ratings` |

## When to use

Collecting a quick 1 to 5 score of satisfaction.

- **Avoid:** Asking for a rating without a way to explain it when the score is low.
- **Tip:** Expose each star as a button with `aria-pressed` and a text label, as the example does.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- Local state via `useState`: the example is a client component and keeps its own state.

## Code

```tsx
import { useState } from "react";

export function Ratings() {
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <fieldset className="grid gap-2">
      <legend className="text-xs font-medium tracking-widest text-zinc-400">HOW WAS YOUR EXPERIENCE?</legend>
      <div role="group" aria-label="Rate your experience" className="flex gap-1 text-2xl" onMouseLeave={() => setHoveredRating(0)}>
        {[1, 2, 3, 4, 5].map((star) => {
          const currentRating = hoveredRating || rating;
          return <button key={star} type="button" aria-label={star + (star === 1 ? " star" : " stars")} aria-pressed={star === rating} onMouseEnter={() => setHoveredRating(star)} onClick={() => setRating(star)} className={star <= currentRating ? "text-amber-400" : "text-zinc-600"}>★</button>;
        })}
      </div>
      <p className="text-xs text-zinc-500">{hoveredRating ? "Preview: " + hoveredRating + " stars" : "Your rating: " + rating + " stars"}</p>
    </fieldset>
  );
}
```

## Structure and accessibility

- Elements used: `button`
- ARIA roles: `group`
- ARIA attributes: `aria-label`, `aria-pressed`
- Guidance: Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `amber` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Buttons](./buttons.md): A considered collection of button styles for every action and state.
- [Badges](./badges.md): Small status indicators with just the right amount of personality.
- [Avatars](./avatars.md): A simple way to put a face to a name, from solo to stacked.
- [Cards](./cards.md): Flexible containers for bringing related content together.
