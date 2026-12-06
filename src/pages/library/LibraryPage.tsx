import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ALL_COMPONENTS } from "../../data/allComponents";
import type { SortOption } from "../../types/SortOption";
import { container } from "../../classes/container";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { filterComponents } from "../../utils/filterComponents";
import { LibraryHero } from "./LibraryHero";
import { LibraryToolbar } from "./LibraryToolbar";
import { CollectionsNav } from "./CollectionsNav";
import { ResultsHeader } from "./ResultsHeader";
import { ResultsGrid } from "./ResultsGrid";
import { EmptyResults } from "./EmptyResults";

export default function LibraryPage() {
  useDocumentTitle("Components");
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const selectedCategory = params.get("category") ?? ALL_COMPONENTS;
  const [sort, setSort] = useState<SortOption>("Featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const results = useMemo(() => filterComponents({ query, category: selectedCategory, sort }), [query, selectedCategory, sort]);

  function setQuery(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set("q", value);
    else next.delete("q");
    setParams(next, { replace: true });
  }

  function setCategory(category: string) {
    const next = new URLSearchParams(params);
    if (category === ALL_COMPONENTS) next.delete("category");
    else next.set("category", category);
    setParams(next);
    setMobileFiltersOpen(false);
  }

  function clearFilters() {
    setParams({});
    setMobileFiltersOpen(false);
  }

  return (
    <main className={`${container} pb-8`}>
      <LibraryHero />
      <LibraryToolbar query={query} onQuery={setQuery} sort={sort} onSort={setSort} filtersOpen={mobileFiltersOpen} onToggleFilters={() => setMobileFiltersOpen(!mobileFiltersOpen)} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <CollectionsNav selected={selectedCategory} onSelect={setCategory} open={mobileFiltersOpen} />
        <section className="min-w-0">
          <ResultsHeader category={selectedCategory} query={query} count={results.length} />
          {results.length ? <ResultsGrid results={results} /> : <EmptyResults onClear={clearFilters} />}
        </section>
      </div>
    </main>
  );
}
