# Studio dashboard

A calm home for your team's work, metrics, and recent activity.

| | |
| --- | --- |
| Slug | `studio-dashboard` |
| Category | Dashboard |
| Kind | `dashboard` |
| Tags | Analytics, Workspace |
| Live preview | `/templates/studio-dashboard` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function StudiodashboardTemplate() {
  return (
    <div className="grid min-h-screen grid-cols-[220px_1fr] bg-zinc-950 text-white">
      <aside className="border-r border-zinc-800 p-5">Workspace<nav className="mt-8 grid gap-2 text-sm text-zinc-400"><a href="/overview">Overview</a><a href="/projects">Projects</a><a href="/settings">Settings</a></nav></aside>
      <main className="p-8"><p className="text-xs text-zinc-500">TUESDAY, MAY 21, 2025</p><h1 className="mt-2 text-2xl">Good morning, Jordan ✳</h1><p className="mt-2 text-sm text-zinc-400">Here’s what’s happening across your studio.</p>
        <section className="mt-7 grid gap-4 sm:grid-cols-3">{["$48,294", "24", "08"].map((value) => <article key={value} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"><p className="text-xs text-zinc-500">OVERVIEW</p><strong className="mt-3 block text-2xl">{value}</strong></article>)}</section>
      </main>
    </div>
  );
}
```
