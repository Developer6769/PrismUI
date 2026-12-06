# Small Hours

A calm launch page for an app that helps make room for better daily habits.

| | |
| --- | --- |
| Slug | `small-hours-app` |
| Category | Mobile app |
| Kind | `mobile-app` |
| Tags | Mobile, Wellness |
| Live preview | `/templates/small-hours-app` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function SmallHoursTemplate() {
  return (
    <main className="min-h-screen bg-[#171823] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-8 py-5"><a href="/" className="font-medium">◒ small hours</a><nav className="flex gap-6 text-sm text-zinc-300"><a href="#rituals">Our approach</a><a href="#app">The app</a></nav><a href="#early-access" className="rounded-full bg-violet-200 px-4 py-2 text-sm text-zinc-900">Get the app</a></header>
      <section className="grid items-center gap-12 px-8 py-20 md:grid-cols-2"><div><p className="text-xs tracking-widest text-violet-200">A LITTLE SPACE FOR YOU</p><h1 className="mt-6 font-serif text-6xl">Find your<br /><em>own rhythm.</em></h1><p className="mt-5 max-w-md text-sm leading-6 text-zinc-300">Gentle routines for a fuller, calmer day. Start small and make the space your own.</p><form id="early-access" className="mt-7 flex max-w-md gap-2"><input required type="email" placeholder="Email address" className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm" /><button className="rounded-lg bg-violet-200 px-4 py-3 text-sm text-zinc-900">Get early access →</button></form></div><aside className="mx-auto w-full max-w-xs rounded-[2rem] border border-white/15 bg-[#222330] p-6"><p className="text-xs text-violet-200">MONDAY · A FRESH START</p><h2 className="mt-8 font-serif text-3xl">Take today one breath at a time.</h2><p className="mt-8 rounded-xl bg-white/5 p-4 text-sm">✓ &nbsp; Step outside <span className="block pl-6 text-xs text-zinc-400">Five minutes is enough</span></p></aside></section>
      <section id="rituals" className="grid gap-4 border-t border-white/10 px-8 py-10 md:grid-cols-3">{["Start where you are", "Keep it gentle", "Notice the difference"].map((item, index) => <article key={item} className="rounded-xl border border-white/10 p-5"><span className="text-xs text-violet-200">0{index + 1}</span><h2 className="mt-6">{item}</h2></article>)}</section>
    </main>
  );
}
```
