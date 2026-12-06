# The Sunday Edit

An inviting journal for essays, field notes, and considered recommendations.

| | |
| --- | --- |
| Slug | `the-sunday-edit` |
| Category | Editorial |
| Kind | `editorial` |
| Tags | Blog, Magazine |
| Live preview | `/templates/the-sunday-edit` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function TheSundayEditTemplate() {
  return (
    <main className="min-h-screen bg-[#eeeae1] text-stone-900">
      <header className="flex items-center justify-between border-b border-stone-400 px-8 py-6"><a href="/" className="font-serif text-2xl">The Sunday Edit</a><nav className="flex gap-5 text-sm"><a href="#stories">Stories</a><a href="#culture">Culture</a><button>Subscribe</button></nav></header>
      <section id="stories" className="grid gap-10 px-8 py-16 md:grid-cols-[1.4fr_.6fr]"><article><p className="text-xs tracking-widest">PLACES · ISSUE 18</p><h1 className="mt-5 max-w-2xl font-serif text-6xl">A slower weekend by the water.</h1><p className="mt-5 max-w-xl text-sm leading-6">Notes on a coastal town, good company, and learning to leave room in the itinerary.</p></article><aside className="border-l border-stone-400 pl-8"><p className="text-xs tracking-widest">FROM THE EDITORS</p>{["The shape of a good room", "Five things worth keeping", "A letter from Lisbon"].map((title) => <a key={title} className="mt-5 block border-b border-stone-300 pb-5 font-serif text-xl" href="#">{title}</a>)}</aside></section>
    </main>
  );
}
```
