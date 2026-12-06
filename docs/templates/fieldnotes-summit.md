# Fieldnotes Summit

A lively, editorial home for a gathering of curious people and good ideas.

| | |
| --- | --- |
| Slug | `fieldnotes-summit` |
| Category | Event |
| Kind | `event` |
| Tags | Conference, Schedule |
| Live preview | `/templates/fieldnotes-summit` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function FieldnotesSummitTemplate() {
  return (
    <main className="min-h-screen bg-[#f0eee7] text-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-300 px-8 py-5"><a href="/" className="font-serif text-xl">FIELDNOTES <small>/ SUMMIT 2026</small></a><nav className="flex gap-6 text-sm"><a href="#speakers">Speakers</a><a href="#schedule">Schedule</a><a href="#tickets">Tickets</a></nav></header>
      <section className="px-8 py-20"><p className="text-xs tracking-widest">SEPTEMBER 18–19 · COPENHAGEN</p><h1 className="mt-6 font-serif text-6xl">Better questions.<br /><em>Brighter futures.</em></h1><p className="mt-5 text-sm">Two days for the people shaping what comes next.</p><a id="tickets" href="#schedule" className="mt-7 inline-block rounded-lg bg-zinc-900 px-5 py-3 text-sm text-white">Save your seat ↗</a></section>
      <section id="schedule" className="grid gap-4 border-t border-zinc-300 px-8 py-8 md:grid-cols-3">{["A more human internet", "Making space for better ideas", "The things we build together"].map((talk) => <article key={talk} className="border-l border-violet-400 pl-4"><p className="text-xs text-zinc-500">09:30 · MAIN STAGE</p><h2 className="mt-2 font-serif text-xl">{talk}</h2></article>)}</section>
    </main>
  );
}
```
