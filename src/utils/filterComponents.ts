import { components } from "../data/components";
import type { LibraryComponent } from "../types/LibraryComponent";
import { ALL_COMPONENTS } from "../data/allComponents";
import type { SortOption } from "../types/SortOption";

import { componentSearchText } from "./componentSearchText";

interface Filters {
  query: string;
  category: string;
  sort: SortOption;
}

/** Filters the catalog by category and search text, then sorts a copy of the result. */
export function filterComponents({ query, category, sort }: Filters): LibraryComponent[] {
  const needle = query.trim().toLowerCase();
  const result = components.filter((component) => {
    const matchesCategory = category === ALL_COMPONENTS || component.category === category;
    return matchesCategory && (!needle || componentSearchText(component).includes(needle));
  });
  if (sort === "A to Z") result.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "Recently added") result.sort((a, b) => Number(Boolean(b.added)) - Number(Boolean(a.added)));
  if (sort === "Featured") result.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return result;
}
