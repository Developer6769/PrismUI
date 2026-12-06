# Notification panels

Bring recent updates together in one quiet, useful panel.

| | |
| --- | --- |
| Slug | `notification-panels` |
| Category | Dashboard |
| Kind | `notifications` |
| Tags | inbox, updates, dashboard |
| Live preview | `/components/notification-panels` |

## When to use

A central list of recent updates with read and unread state.

- **Avoid:** Marking everything as important.
- **Tip:** Show unread with text or an icon as well as color, and offer "Mark all read".

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- No state or extra dependencies: the example is a pure presentational component.

## Code

```tsx
export function Notificationpanels() {
  return (
    <section className="max-w-md divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-zinc-900 p-4"><h2 className="mb-2 text-sm font-medium text-white">Notifications</h2><article className="flex gap-3 py-3 text-sm text-zinc-200"><span className="grid size-8 place-items-center rounded-full bg-orange-200 text-xs text-zinc-900">AK</span><span>Avery mentioned you<small className="mt-1 block text-xs text-zinc-500">In Website refresh · 8 min ago</small></span></article><article className="flex gap-3 py-3 text-sm text-zinc-200"><span className="grid size-8 place-items-center rounded-full bg-sky-200 text-xs text-zinc-900">SL</span><span>A review is ready<small className="mt-1 block text-xs text-zinc-500">Brand exploration · 2 hours ago</small></span></article></section>
  );
}
```

## Structure and accessibility

- Elements used: none
- ARIA roles: none
- ARIA attributes: none
- Guidance: Charts and statistics need a text alternative (`role="img"` with `aria-label`, or a table); do not rely on color alone.

## Customizing

- Colors use Tailwind's `zinc` neutrals with a `orange` / `sky` accent. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the `rounded-*` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

- [Statistics cards](./statistics-cards.md): Make the numbers that matter easy to scan at a glance.
- [Charts](./charts.md): An understated area chart for trends that tell a story.
- [Activity feeds](./activity-feeds.md): A useful timeline of the small things moving your team forward.
- [Data tables](./data-tables.md): Bring rows of real-world information into clear focus.
