import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import type { LibraryComponent } from "../../../types/LibraryComponent";

interface SearchResultsProps {
  query: string;
  matches: LibraryComponent[];
  onPick: (slug: string) => void;
  onClose: () => void;
}

export function SearchResults({ query, matches, onPick, onClose }: SearchResultsProps) {
  return (
      <div className="absolute right-0 top-11 z-40 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/30">
        {matches.length ? (
          matches.map((item) => (
            <button key={item.slug} onClick={() => onPick(item.slug)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-surface-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-tint text-accent"><Search size={13} /></span>
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-sm font-medium text-fg">{item.name}</strong>
                <small className="block truncate text-xs text-muted">{item.category} · {item.description}</small>
              </span>
              <ArrowRight size={14} className="text-muted-2" />
            </button>
          ))
        ) : (
          <div className="px-4 py-5 text-sm text-muted">No components found for “{query}”</div>
        )}
        {matches.length > 0 && (
          <Link to={`/components?q=${encodeURIComponent(query)}`} onClick={() => onClose()} className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-accent transition hover:bg-surface-3">
            View all results <ArrowRight size={13} />
          </Link>
        )}
      </div>
  );
}
