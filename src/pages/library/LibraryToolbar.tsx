import { SlidersHorizontal } from "lucide-react";
import type { SortOption } from "../../types/SortOption";
import { LibrarySearch } from "./LibrarySearch";
import { SortSelect } from "./SortSelect";

interface LibraryToolbarProps {
  query: string;
  onQuery: (query: string) => void;
  sort: SortOption;
  onSort: (sort: SortOption) => void;
  filtersOpen: boolean;
  onToggleFilters: () => void;
}

export function LibraryToolbar({ query, onQuery, sort, onSort, filtersOpen, onToggleFilters }: LibraryToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 py-5">
      <LibrarySearch query={query} onChange={onQuery} />
      <div className="ml-auto flex items-center gap-2">
        <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-muted lg:hidden" onClick={onToggleFilters} aria-expanded={filtersOpen}>
          <SlidersHorizontal size={15} /> Filters
        </button>
        <SortSelect sort={sort} onChange={onSort} />
      </div>
    </div>
  );
}
