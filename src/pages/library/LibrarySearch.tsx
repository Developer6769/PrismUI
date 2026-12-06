import { Search, X } from "lucide-react";

interface LibrarySearchProps {
  query: string;
  onChange: (query: string) => void;
}

export function LibrarySearch({ query, onChange }: LibrarySearchProps) {
  return (
    <label className="flex h-10 min-w-0 flex-1 items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-muted-2 transition focus-within:border-accent sm:max-w-md">
      <Search size={16} />
      <input
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search components, categories, tags…"
        aria-label="Search library"
        className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted-2"
      />
      {query && (
        <button onClick={() => onChange("")} aria-label="Clear search" className="text-muted hover:text-fg"><X size={14} /></button>
      )}
    </label>
  );
}
