# Atelier portfolio

A tactile creative portfolio for showing selected work and thoughtful process.

| | |
| --- | --- |
| Slug | `atelier-portfolio` |
| Category | Portfolio |
| Kind | `portfolio` |
| Tags | Creative, Editorial |
| Live preview | `/templates/atelier-portfolio` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function AtelierportfolioTemplate() {
  return (
    <main className="min-h-screen bg-[#ded7c8] text-stone-900">
      <header className="flex items-center justify-between px-8 py-6"><a href="/" className="font-serif text-2xl">Mara Studio</a><nav className="flex gap-6 text-sm"><a href="#work">Work</a><a href="#about">About</a></nav></header>
      <section className="px-8 pb-16 pt-20"><p className="text-xs tracking-widest">INDEPENDENT DESIGN STUDIO</p><h1 className="mt-6 max-w-3xl font-serif text-6xl leading-tight">Objects, identities, and spaces with a point of view.</h1></section>
      <section id="work" className="grid gap-5 px-8 md:grid-cols-2">{["Hinterland", "Still Life", "Common Form"].map((project) => <article key={project} className="aspect-[4/3] rounded-sm bg-stone-500/20 p-6"><span className="text-xs tracking-widest">SELECTED PROJECT</span><h2 className="mt-3 font-serif text-3xl">{project}</h2></article>)}</section>
    </main>
  );
}
```
