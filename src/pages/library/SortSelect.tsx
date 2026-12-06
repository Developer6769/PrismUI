import { ArrowDownWideNarrow } from "lucide-react";
import { sortOptions } from "../../data/sortOptions";
import type { SortOption } from "../../types/SortOption";

interface SortSelectProps {
  sort: SortOption;
  onChange: (sort: SortOption) => void;
}

export function SortSelect({ sort, onChange }: SortSelectProps) {
  return (
    <label className="flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-muted">
      <ArrowDownWideNarrow size={15} />
      <select value={sort} onChange={(event) => onChange(event.target.value as SortOption)} aria-label="Sort components" className="bg-transparent text-sm text-fg outline-none [&>option]:bg-surface">
        {sortOptions.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
