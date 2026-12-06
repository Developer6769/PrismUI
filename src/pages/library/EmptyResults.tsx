import { Search, X } from "lucide-react";

export function EmptyResults({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-tint text-accent"><Search size={20} /></span>
      <h2 className="mt-5 text-xl font-medium tracking-tight text-fg">Nothing here just yet.</h2>
      <p className="mt-2 text-sm text-muted">Try a different search, or explore one of our collections.</p>
      <button className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm text-muted transition hover:text-fg" onClick={onClear}>
        Clear filters <X size={14} />
      </button>
    </div>
  );
}
