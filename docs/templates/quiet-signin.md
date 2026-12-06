# Quiet sign in

A focused, welcoming entry point for your next product.

| | |
| --- | --- |
| Slug | `quiet-signin` |
| Category | Authentication |
| Kind | `auth` |
| Tags | Auth, Minimal |
| Live preview | `/templates/quiet-signin` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

```tsx
export function QuietsigninTemplate() {
  return (
    <main className="grid min-h-screen bg-zinc-950 text-white md:grid-cols-2">
      <section className="flex flex-col justify-between bg-violet-950/30 p-10"><a href="/" className="text-sm">◈ &nbsp; SOMETHING GOOD</a><div><h1 className="font-serif text-5xl">A quieter place<br />to do your <em>best work.</em></h1><p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">A little more space for the thoughts that matter.</p></div><small className="text-xs text-zinc-500">GOOD WORK, WELL MADE.</small></section>
      <section className="grid place-items-center p-8"><form className="grid w-full max-w-sm gap-4"><h2 className="text-2xl">Welcome back</h2><p className="text-sm text-zinc-400">Let’s pick up right where you left off.</p><input type="email" placeholder="Email address" className="rounded-lg border border-zinc-700 bg-transparent px-3 py-3" /><input type="password" placeholder="Password" className="rounded-lg border border-zinc-700 bg-transparent px-3 py-3" /><button className="rounded-lg bg-violet-300 py-3 text-sm font-medium text-zinc-950">Sign in →</button></form></section>
    </main>
  );
}
```
