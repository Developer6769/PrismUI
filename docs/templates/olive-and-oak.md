# Olive & Oak

A welcoming restaurant site for seasonal menus and memorable evenings.

| | |
| --- | --- |
| Slug | `olive-and-oak` |
| Category | Restaurant |
| Kind | `restaurant` |
| Tags | Dining, Reservations |
| Live preview | `/templates/olive-and-oak` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function OliveOakTemplate() {
  return (
    <main className="min-h-screen bg-[#f1eee5] text-stone-900">
      <header className="flex items-center justify-between border-b border-stone-300 px-8 py-5"><a href="/" className="font-serif text-xl">OLIVE <span>&</span> OAK</a><nav className="flex gap-5 text-sm"><a href="#menu">Our menu</a><a href="#story">Our story</a><a href="#reserve">Reservations</a></nav></header>
      <section className="px-8 py-20"><p className="text-xs tracking-widest">SEASONAL COOKING · COPENHAGEN</p><h1 className="mt-5 font-serif text-6xl">A good table<br />brings us <em>together.</em></h1><p className="mt-5 text-sm text-stone-600">Ingredients from nearby. A little fire. Plenty of time.</p><a id="reserve" href="mailto:hello@oliveandoak.example" className="mt-7 inline-block rounded-full border border-stone-500 px-5 py-3 text-sm">Book your evening ↗</a></section>
      <section id="menu" className="border-t border-stone-300 px-8 py-8"><p className="text-xs tracking-widest">TONIGHT’S FAVORITES</p>{[["Charred carrots", "Hazelnut, herbs, cultured cream", "$16"], ["Roast chicken", "Lemon, garden greens, pan jus", "$29"]].map(([dish, note, price]) => <article key={dish} className="flex justify-between border-b border-stone-300 py-4"><span><strong className="font-serif text-lg">{dish}</strong><small className="mt-1 block text-xs text-stone-600">{note}</small></span><span>{price}</span></article>)}</section>
    </main>
  );
}
```
