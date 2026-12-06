# Northstar

An editorial landing page for a product with a clear point of view.

| | |
| --- | --- |
| Slug | `northstar-saas` |
| Category | SaaS landing page |
| Kind | `landing` |
| Tags | Marketing, SaaS |
| Live preview | `/templates/northstar-saas` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function NorthstarTemplate() {
  return (
    <main className="bg-[#e6e1d5] text-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-400/50 px-8 py-5"><a href="/" className="font-serif text-xl">northstar.</a><nav className="flex gap-6 text-sm"><a href="#approach">Approach</a><a href="#stories">Stories</a></nav><a href="mailto:hello@northstar.studio">Let’s talk ↗</a></header>
      <section className="px-8 py-24"><p className="text-xs tracking-widest">INDEPENDENT DIGITAL STUDIO</p><h1 className="mt-6 font-serif text-6xl">Ideas that<br />find their <em>people.</em></h1><p className="mt-5 max-w-md text-sm leading-6">We make thoughtful things for a world that needs more of them.</p><a href="#approach" className="mt-7 inline-block rounded-full border border-zinc-700 px-5 py-3 text-sm">Explore our work →</a></section>
      <section id="approach" className="grid gap-8 border-t border-zinc-400/50 px-8 py-12 md:grid-cols-3">Thoughtful strategy · Considered design · The good kind of details</section>
    </main>
  );
}
```
