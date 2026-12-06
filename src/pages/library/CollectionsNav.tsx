import { SlidersHorizontal } from "lucide-react";
import { ALL_COMPONENTS } from "../../data/allComponents";
import { categories } from "../../data/categories";
import { components } from "../../data/components";
import { cn } from "../../utils/cn";
import { filterButton } from "./filterButton";

interface CollectionsNavProps {
  selected: string;
  onSelect: (category: string) => void;
  open: boolean;
}

export function CollectionsNav({ selected, onSelect, open }: CollectionsNavProps) {
  return (
    <aside className={cn("lg:sticky lg:top-24 lg:block lg:self-start", open ? "block" : "hidden")}>
      <span className="mb-2 block px-3 text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">Collections</span>
      <nav className="flex flex-col gap-0.5" aria-label="Collections">
        <button className={filterButton(selected === ALL_COMPONENTS)} onClick={() => onSelect(ALL_COMPONENTS)}>
          <SlidersHorizontal size={14} /><span className="flex-1">All components</span><small className="text-xs text-muted-2">{components.length}</small>
        </button>
        {categories.map((category, index) => (
          <button key={category.name} className={filterButton(selected === category.name)} onClick={() => onSelect(category.name)}>
            <span className="font-mono text-[11px] text-accent">0{index + 1}</span><span className="flex-1">{category.name}</span><small className="text-xs text-muted-2">{category.count}</small>
          </button>
        ))}
      </nav>
    </aside>
  );
}
