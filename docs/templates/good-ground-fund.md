# Good Ground Fund

A hopeful giving page that turns community support into local action.

| | |
| --- | --- |
| Slug | `good-ground-fund` |
| Category | Nonprofit |
| Kind | `nonprofit` |
| Tags | Community, Giving |
| Live preview | `/templates/good-ground-fund` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function GoodGroundFundTemplate() {
  return (
    <main className="min-h-screen bg-[#f4f2e9] text-[#26352c]">
      <header className="flex items-center justify-between border-b border-[#d8ddcf] px-8 py-5"><a href="/" className="text-sm font-semibold tracking-widest">GOOD GROUND <span className="text-[#829775]">FUND</span></a><nav className="flex gap-6 text-sm"><a href="#impact">Our work</a><a href="#stories">Stories</a><a href="#give">Give</a></nav></header>
      <section className="grid gap-10 px-8 py-16 md:grid-cols-[1.2fr_.8fr]"><div><p className="text-xs tracking-widest text-[#71866b]">GROWING CHANGE, TOGETHER</p><h1 className="mt-6 font-serif text-6xl">Small gifts.<br /><em>Lasting roots.</em></h1><p className="mt-5 max-w-md text-sm leading-6 text-[#68746a]">We back the neighbors building a brighter future, one block at a time.</p><a href="#impact" className="mt-7 inline-block text-sm">See what we’re growing →</a></div><form id="give" className="rounded-2xl border border-[#d8ddcf] bg-white p-6"><p className="text-xs tracking-widest">MAKE A DIFFERENCE</p><h2 className="mt-3 font-serif text-2xl">Choose your gift</h2><p className="mt-2 text-sm text-[#68746a]">Every contribution helps local ideas grow.</p><div className="mt-5 flex gap-2">{["$25", "$50", "$100"].map((amount) => <button type="button" key={amount} className="rounded-lg border border-[#cbd4c6] px-4 py-2">{amount}</button>)}</div><button className="mt-4 w-full rounded-lg bg-[#36523d] py-3 text-sm text-white">Give today →</button></form></section>
      <section id="impact" className="grid gap-5 border-t border-[#d8ddcf] px-8 py-9 sm:grid-cols-3"><article><strong className="block font-serif text-3xl">18</strong><span className="text-sm">Neighborhood projects</span></article><article><strong className="block font-serif text-3xl">240</strong><span className="text-sm">Local volunteers</span></article><article><strong className="block font-serif text-3xl">6</strong><span className="text-sm">Communities supported</span></article></section>
    </main>
  );
}
```
