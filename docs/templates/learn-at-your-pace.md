# Learn at your pace

A clear course landing page that turns a big skill into a practical next step.

| | |
| --- | --- |
| Slug | `learn-at-your-pace` |
| Category | Online course |
| Kind | `course` |
| Tags | Education, Learning |
| Live preview | `/templates/learn-at-your-pace` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function LearnatyourpaceTemplate() {
  return (
    <main className="min-h-screen bg-[#eeeaf2] text-zinc-900">
      <header className="flex items-center justify-between border-b border-violet-200 px-8 py-5"><a href="/" className="text-xs font-semibold tracking-widest">COMMON SCHOOL</a><nav className="flex gap-5 text-sm"><a href="#curriculum">Curriculum</a><a href="#instructor">Instructor</a></nav></header>
      <section className="grid gap-10 px-8 py-16 md:grid-cols-[1.2fr_.8fr]"><div><p className="text-xs tracking-widest">THE PRACTICE OF CREATIVE WORK · 6 WEEKS</p><h1 className="mt-5 font-serif text-6xl">Make your next<br />big idea <em>happen.</em></h1><p className="mt-5 max-w-lg text-sm leading-6 text-zinc-600">A practical course for moving from a spark to something real, one good step at a time.</p><a href="#curriculum" className="mt-7 inline-block rounded-lg bg-violet-900 px-5 py-3 text-sm text-white">Join the next cohort →</a></div><aside className="grid content-center rounded-2xl bg-violet-200 p-8"><p className="text-xs tracking-widest">01 — 06</p><strong className="mt-6 font-serif text-4xl">From rough thought to <em>real work.</em></strong><small className="mt-6 text-xs tracking-widest">SELF-PACED · START ANYTIME</small></aside></section>
      <section id="curriculum" className="grid gap-3 px-8 pb-12">{["Find the real question", "Make a small first version", "Share it, learn, refine"].map((lesson, index) => <article key={lesson} className="flex items-center gap-4 border-t border-violet-200 py-4"><span className="text-xs text-violet-700">0{index + 1}</span><strong className="font-serif text-lg">{lesson}</strong></article>)}</section>
    </main>
  );
}
```
