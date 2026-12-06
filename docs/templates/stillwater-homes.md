# Stillwater Homes

A considered property showcase for finding a place to feel at home.

| | |
| --- | --- |
| Slug | `stillwater-homes` |
| Category | Real estate |
| Kind | `real-estate` |
| Tags | Property, Listings |
| Live preview | `/templates/stillwater-homes` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function StillwaterHomesTemplate() {
  return (
    <main className="min-h-screen bg-[#f2efe8] text-[#2c302d]">
      <header className="flex items-center justify-between border-b border-[#ded9cf] px-8 py-5"><a href="/" className="text-sm font-medium tracking-widest">STILLWATER HOMES</a><nav className="flex gap-6 text-sm"><a href="#homes">Find a home</a><a href="#approach">Our approach</a><a href="#contact">Talk to us</a></nav></header>
      <section className="grid items-center gap-10 px-8 py-16 md:grid-cols-2"><div><p className="text-xs tracking-widest text-[#83755f]">ROOM TO LIVE A LITTLE MORE</p><h1 className="mt-6 font-serif text-6xl">Find your<br /><em>kind of home.</em></h1><p className="mt-5 max-w-md text-sm leading-6 text-[#77766e]">Thoughtful homes in the places you love, chosen for the life you want to live.</p><a id="contact" href="mailto:hello@stillwater.example" className="mt-7 inline-block rounded-lg bg-[#39473d] px-5 py-3 text-sm text-white">Talk with an advisor →</a></div><article className="flex min-h-72 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#c9c4b1] via-[#dfd8c8] to-[#9b9d88] p-6"><span className="text-xs tracking-widest">FEATURED HOME · NORTH SHORE</span><h2 className="mt-3 font-serif text-3xl">The Willow House</h2><p className="mt-2 text-sm">3 beds · 2 baths · 1,840 sq ft</p></article></section>
      <section id="homes" className="border-t border-[#ded9cf] px-8 py-8"><h2 className="font-serif text-2xl">A few places to begin</h2>{["A home among the trees", "Light over the water", "A little room to grow"].map((home) => <article key={home} className="flex justify-between border-b border-[#ded9cf] py-4"><strong>{home}</strong><span className="text-sm text-[#77766e]">Explore home →</span></article>)}</section>
    </main>
  );
}
```
