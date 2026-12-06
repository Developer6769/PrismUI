# Newsletter signups

A simple invitation to stay in touch and hear what’s next.

| | |
| --- | --- |
| Slug | `newsletter-signups` |
| Category | Sections |
| Kind | `newsletter` |
| Tags | email, subscription, marketing |
| Live preview | `/components/newsletter-signups` |

## When to use

Collecting an email address with a clear promise of what they will get.

- **Avoid:** Pre-ticked consent or vague promises.
- **Tip:** Confirm success in text and explain how often you will write.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Newslettersignups() {
  return (
    <form className="grid max-w-md gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-5"><p className="text-xs tracking-widest text-violet-300">A NOTE NOW AND THEN</p><strong className="text-lg text-white">Good ideas, delivered gently.</strong><p className="text-sm text-zinc-400">Occasional updates, always worth opening.</p><div className="flex gap-2"><input type="email" required placeholder="Email address" className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white" /><button className="rounded-lg bg-violet-300 px-3 text-zinc-950" aria-label="Subscribe">→</button></div></form>
  );
}
```

## Structure and accessibility

- Elements used: `form`, `input`, `button`
- ARIA roles: none
- ARIA attributes: `aria-label`
- Guidance: Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `violet` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Hero sections](./hero-sections.md): A confident opening for products with something to say.
- [Pricing tables](./pricing-tables.md): Make the right plan easy to understand and even easier to choose.
- [Testimonials](./testimonials.md): Put thoughtful customer stories front and center.
- [Feature grids](./feature-grids.md): A balanced overview of what makes a product worth trying.
