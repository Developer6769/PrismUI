# Fieldstore

A refined storefront for products that deserve room to tell their story.

| | |
| --- | --- |
| Slug | `fieldstore-commerce` |
| Category | E-commerce |
| Kind | `commerce` |
| Tags | Shop, Retail |
| Live preview | `/templates/fieldstore-commerce` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function FieldstoreTemplate() {
  return (
    <main className="min-h-screen bg-[#f3f0e8] text-stone-900">
      <header className="flex items-center justify-between border-b border-stone-300 px-8 py-5"><a href="/" className="font-serif text-xl">fieldstore</a><nav className="flex gap-5 text-sm"><a href="#shop">Shop</a><a href="#journal">Journal</a><button>Bag (0)</button></nav></header>
      <section className="px-8 py-14"><p className="text-xs tracking-widest">THE EVERYDAY COLLECTION</p><h1 className="mt-4 font-serif text-5xl">Made for daily rituals.</h1></section>
      <section id="shop" className="grid gap-5 px-8 md:grid-cols-3">{[["Stoneware Cup", "$38"], ["Linen Throw", "$84"], ["Field Notes", "$16"]].map(([name, price]) => <article key={name}><div className="aspect-square bg-stone-300" /><h2 className="mt-4 font-serif text-xl">{name}</h2><p className="text-sm text-stone-600">{price}</p></article>)}</section>
    </main>
  );
}
```
