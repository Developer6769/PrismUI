# FAQ sections

Answer common questions in a tidy, approachable layout.

| | |
| --- | --- |
| Slug | `faq-sections` |
| Category | Sections |
| Kind | `faq` |
| Tags | questions, support, content |
| Live preview | `/components/faq-sections` |

## When to use

Answering the questions people ask before they buy or sign up.

- **Avoid:** Using it to hide important terms.
- **Tip:** Write questions as people ask them, and keep answers short with a link to more.

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function FAQsections() {
  return (
    <section className="max-w-2xl"><p className="text-xs tracking-widest text-violet-300">GOOD TO KNOW</p><h2 className="my-4 text-2xl font-medium text-white">A few things you might be wondering.</h2><details open className="border-t border-zinc-800 py-4"><summary className="cursor-pointer text-sm text-zinc-200">How do I get started?</summary><p className="mt-2 text-sm text-zinc-400">Choose a component, preview it, and adapt the code.</p></details><details className="border-t border-zinc-800 py-4"><summary className="cursor-pointer text-sm text-zinc-200">Can I use these in my project?</summary><p className="mt-2 text-sm text-zinc-400">Yes. Copy the code and tailor it to your needs.</p></details></section>
  );
}
```

## Structure and accessibility

- Elements used: `details`
- ARIA roles: none
- ARIA attributes: none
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
