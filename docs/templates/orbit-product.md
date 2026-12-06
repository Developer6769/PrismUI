# Orbit

A focused product introduction with a crisp story and clear feature highlights.

| | |
| --- | --- |
| Slug | `orbit-product` |
| Category | Product launch |
| Kind | `product` |
| Tags | Product, Launch |
| Live preview | `/templates/orbit-product` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function OrbitTemplate() {
  return (
    <main className="min-h-screen bg-[#f3f1ec] text-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-200 px-8 py-5"><a href="/" className="font-semibold"><span className="text-violet-600">◉</span> orbit</a><nav className="flex gap-5 text-sm"><a href="#features">Product</a><a href="#stories">Stories</a><a href="#early-access">Get early access</a></nav></header>
      <section className="px-8 py-16 text-center"><p className="text-xs tracking-widest">LESS SCATTER. MORE SIGNAL.</p><h1 className="mt-5 font-serif text-6xl">Your team’s work,<br />in <em>one orbit.</em></h1><p className="mx-auto mt-5 max-w-md text-sm leading-6 text-zinc-600">Bring plans, conversations, and next steps into a calmer shared space.</p><a id="early-access" href="mailto:hello@orbit.example" className="mt-7 inline-block rounded-lg bg-zinc-900 px-5 py-3 text-sm text-white">Meet Orbit ↗</a></section>
      <section id="features" className="mx-auto grid max-w-4xl gap-3 px-8 pb-12 md:grid-cols-3">{["See the whole picture", "Keep good work moving", "Make space to focus"].map((feature, index) => <article key={feature} className="rounded-xl border border-zinc-200 bg-white p-5"><span className="text-xs text-violet-600">0{index + 1}</span><h2 className="mt-8 font-medium">{feature}</h2></article>)}</section>
    </main>
  );
}
```
