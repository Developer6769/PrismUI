# Clear pricing

A transparent pricing page that helps customers choose with confidence.

| | |
| --- | --- |
| Slug | `clear-pricing` |
| Category | Pricing |
| Kind | `pricing` |
| Tags | Plans, Conversion |
| Live preview | `/templates/clear-pricing` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function ClearpricingTemplate() {
  return (
    <main className="bg-[#f0ede6] px-8 py-10 text-zinc-900">
      <header className="flex items-center justify-between"><a href="/" className="font-serif text-xl">commonground</a><nav className="flex gap-6 text-sm"><a href="#plans">Plans</a><a href="#faq">FAQ</a></nav></header>
      <section className="mx-auto max-w-2xl py-16 text-center"><p className="text-xs tracking-widest">MADE FOR SMALL TEAMS</p><h1 className="mt-5 font-serif text-5xl">Simple plans.<br />Serious <em>momentum.</em></h1><p className="mt-4 text-sm">Everything you need to do your best work.</p></section>
      <section id="plans" className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">{["STARTER", "STUDIO", "COLLECTIVE"].map((plan) => <article key={plan} className="rounded-xl border border-zinc-300 bg-white p-6"><p className="text-xs tracking-widest">{plan}</p><h2 className="mt-4 font-serif text-3xl">$24 <small className="text-sm">/ seat / month</small></h2><button className="mt-5 w-full rounded-lg bg-zinc-900 py-3 text-sm text-white">Get started →</button></article>)}</section>
    </main>
  );
}
```
