# Still Wellness

A welcoming studio site for mindful movement, classes, and new beginnings.

| | |
| --- | --- |
| Slug | `still-wellness` |
| Category | Wellness |
| Kind | `wellness` |
| Tags | Movement, Studio |
| Live preview | `/templates/still-wellness` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function StillWellnessTemplate() {
  return (
    <main className="min-h-screen bg-[#f3f0f3] text-[#342f3b]">
      <header className="flex items-center justify-between border-b border-[#e1dae4] px-8 py-5"><a href="/" className="text-sm font-medium tracking-widest">STILL WELLNESS</a><nav className="flex gap-6 text-sm"><a href="#classes">Classes</a><a href="#teachers">Our teachers</a><a href="#visit">Visit</a></nav><a href="#classes" className="rounded-full bg-[#4e4359] px-4 py-2 text-sm text-white">Book a class</a></header>
      <section className="px-8 py-20 text-center"><p className="text-xs tracking-widest text-[#80718d]">MOVE AT YOUR OWN PACE</p><h1 className="mt-6 font-serif text-6xl">Come back<br /><em>to yourself.</em></h1><p className="mx-auto mt-5 max-w-md text-sm leading-6 text-[#77717b]">Mindful movement for wherever you are today. No perfect poses required.</p><a id="visit" href="#classes" className="mt-7 inline-block rounded-lg bg-[#4e4359] px-5 py-3 text-sm text-white">Find your class →</a></section>
      <section id="classes" className="mx-auto max-w-4xl border-t border-[#e1dae4] px-8 py-8"><h2 className="mb-5 font-serif text-2xl">This week at Still</h2>{[["MON", "Slow flow", "9:30", "Mina"], ["WED", "Restore", "18:00", "Jo"], ["SAT", "Open practice", "10:00", "Sam"]].map(([day, name, time, teacher]) => <article key={day} className="flex items-center gap-5 border-b border-[#e1dae4] py-4"><span className="text-xs text-[#80718d]">{day}</span><strong className="flex-1">{name}<small className="block font-normal text-[#77717b]">{teacher} · All levels</small></strong><time className="text-sm">{time}</time><a href="#visit" className="text-sm">Join →</a></article>)}</section>
    </main>
  );
}
```
