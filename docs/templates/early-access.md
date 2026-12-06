# Early access

A warm launch page that turns anticipation into an engaged early audience.

| | |
| --- | --- |
| Slug | `early-access` |
| Category | Waitlist |
| Kind | `waitlist` |
| Tags | Launch, Signup |
| Live preview | `/templates/early-access` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function EarlyaccessTemplate() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#17151c] px-6 text-white">
      <section className="max-w-xl text-center"><p className="text-xs tracking-[.2em] text-violet-200">COMING SOON</p><h1 className="mt-6 font-serif text-6xl leading-none">Make more room for <em>good work.</em></h1><p className="mx-auto mt-6 max-w-md text-sm leading-6 text-zinc-400">A calmer place to plan, create, and share with the people who matter.</p><form className="mx-auto mt-8 flex max-w-md gap-2"><input required type="email" placeholder="you@company.com" className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm" /><button className="rounded-lg bg-violet-300 px-5 py-3 text-sm font-medium text-zinc-950">Join waitlist</button></form></section>
    </main>
  );
}
```
