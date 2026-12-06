import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownWideNarrow, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { categories } from "../data/categories";
import { components } from "../data/components";
import { type ComponentCategory } from "../types/ComponentCategory";
import ComponentCard from "../components/library/ComponentCard";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { PageHero } from "../components/ui/PageHero";
import { cn } from "../utils/cn";
import { container } from "../classes/container";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function LibraryPage() {
  useDocumentTitle("Components");
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const selectedCategory = params.get("category") ?? "All components";
  const [sort, setSort] = useState("Featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const result = components.filter((component) => {
      const matchesCategory = selectedCategory === "All components" || component.category === selectedCategory;
      const text = `${component.name} ${component.category} ${component.description} ${component.tags.join(" ")}`.toLowerCase();
      return matchesCategory && (!needle || text.includes(needle));
    });
    if (sort === "A to Z") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Recently added") result.sort((a, b) => Number(Boolean(b.added)) - Number(Boolean(a.added)));
    if (sort === "Featured") result.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return result;
  }, [query, selectedCategory, sort]);

  function setCategory(category: string) {
    const next = new URLSearchParams(params);
    if (category === "All components") next.delete("category");
    else next.set("category", category);
    setParams(next);
  }

  const filterButton = (active: boolean) => cn(
    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition",
    active ? "bg-tint font-medium text-accent" : "text-muted hover:bg-surface-3 hover:text-fg",
  );

  return (
    <main className={`${container} pb-8`}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Components" }]} />
      <PageHero
        eyebrow="The component library"
        title="Small details."
        accent="Big difference."
        aside={
          <div className="text-left md:text-right">
            <span className="text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">The library</span>
            <strong className="block text-5xl font-medium tracking-tight text-fg">{components.length.toString().padStart(3, "0")}</strong>
            <small className="text-xs uppercase tracking-[.14em] text-muted-2">Components &amp; counting</small>
          </div>
        }
      >
        Thoughtful building blocks for the things you can’t wait to make. Pick one, make it yours, make something good.
      </PageHero>

      <div className="flex flex-wrap items-center gap-3 py-5">
        <label className="flex h-10 min-w-0 flex-1 items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-muted-2 transition focus-within:border-accent sm:max-w-md">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => {
              const next = new URLSearchParams(params);
              if (event.target.value) next.set("q", event.target.value);
              else next.delete("q");
              setParams(next, { replace: true });
            }}
            placeholder="Search components, categories, tags…"
            aria-label="Search library"
            className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted-2"
          />
          {query && (
            <button onClick={() => { const next = new URLSearchParams(params); next.delete("q"); setParams(next); }} aria-label="Clear search" className="text-muted hover:text-fg"><X size={14} /></button>
          )}
        </label>
        <div className="ml-auto flex items-center gap-2">
          <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-muted lg:hidden" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)} aria-expanded={mobileFiltersOpen}>
            <SlidersHorizontal size={15} /> Filters
          </button>
          <label className="flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-muted">
            <ArrowDownWideNarrow size={15} />
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort components" className="bg-transparent text-sm text-fg outline-none [&>option]:bg-surface">
              <option>Featured</option>
              <option>Recently added</option>
              <option>A to Z</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className={cn("lg:sticky lg:top-24 lg:block lg:self-start", mobileFiltersOpen ? "block" : "hidden")}>
          <span className="mb-2 block px-3 text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">Collections</span>
          <nav className="flex flex-col gap-0.5" aria-label="Collections">
            <button className={filterButton(selectedCategory === "All components")} onClick={() => { setCategory("All components"); setMobileFiltersOpen(false); }}>
              <SlidersHorizontal size={14} /><span className="flex-1">All components</span><small className="text-xs text-muted-2">{components.length}</small>
            </button>
            {categories.map((category, index) => (
              <button key={category.name} className={filterButton(selectedCategory === category.name)} onClick={() => { setCategory(category.name as ComponentCategory); setMobileFiltersOpen(false); }}>
                <span className="font-mono text-[11px] text-accent">0{index + 1}</span><span className="flex-1">{category.name}</span><small className="text-xs text-muted-2">{category.count}</small>
              </button>
            ))}
          </nav>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
            <span>{selectedCategory === "All components" ? "All components" : selectedCategory}{query && ` · Results for “${query}”`}</span>
            <span>{filtered.length.toString().padStart(2, "0")} components</span>
          </div>
          {filtered.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((component, index) => (
                <motion.div
                  key={component.slug}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : (index % 4) * 0.055, ease: "easeOut" }}
                >
                  <ComponentCard component={component} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-tint text-accent"><Search size={20} /></span>
              <h2 className="mt-5 text-xl font-medium tracking-tight text-fg">Nothing here just yet.</h2>
              <p className="mt-2 text-sm text-muted">Try a different search, or explore one of our collections.</p>
              <button className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm text-muted transition hover:text-fg" onClick={() => { setParams({}); setMobileFiltersOpen(false); }}>
                Clear filters <X size={14} />
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
