import { ArrowUpRight, Code2 } from "lucide-react";

import type { LibraryComponent } from "../../types/LibraryComponent";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function DesignNote({ component }: { component: LibraryComponent }) {
  return (
    <aside className="self-start rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between"><Eyebrow><Code2 size={12} /> A quick note</Eyebrow><ArrowUpRight size={14} className="text-muted-2" /></div>
      <h3 className="mt-4 text-2xl font-medium leading-tight tracking-tight">Good design<br />is in the details.</h3>
      <p className="mt-3 text-sm leading-6 text-muted">This piece is a starting point, not a finish line. Make it fit your product, your people, and the way you like to work.</p>
      <div className="mt-5 flex flex-wrap gap-2">{component.tags.map((tag) => <span key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tag}</span>)}</div>
      <div className="mt-5 flex items-center justify-between rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-xs"><span className="text-muted-2">Requires</span><code className="text-accent">Tailwind CSS v4+</code></div>
    </aside>
  );
}
