import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownWideNarrow, ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { categories, components, type ComponentCategory } from "../data/components";
import ComponentCard from "../components/ComponentCard";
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

  return (
    <main className="library-page page-width">
      <div className="breadcrumbs page-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Components</strong></div>
      <section className="library-heading"><div><span className="eyebrow"><span className="eyebrow-dot" /> THE COMPONENT LIBRARY</span><h1>Small details.<br /><span>Big difference.</span></h1><p>Thoughtful building blocks for the things you can’t wait to make.<br className="desktop-break" /> Pick one, make it yours, make something good.</p></div><div className="library-heading-aside"><span>THE LIBRARY</span><strong>{components.length.toString().padStart(3, "0")}</strong><small>COMPONENTS<br />& COUNTING</small><i /></div></section>
      <div className="library-toolbar"><label className="library-search"><Search size={16} /><input value={query} onChange={(event) => { const next = new URLSearchParams(params); if (event.target.value) next.set("q", event.target.value); else next.delete("q"); setParams(next, { replace: true }); }} placeholder="Search components, categories, tags..." aria-label="Search library" />{query && <button onClick={() => { const next = new URLSearchParams(params); next.delete("q"); setParams(next); }} aria-label="Clear search"><X size={14} /></button>}</label><div className="library-toolbar-right"><button className="filter-mobile-button" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}><SlidersHorizontal size={15} /> Filters</button><label className="sort-select"><ArrowDownWideNarrow size={15} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort components"><option>Featured</option><option>Recently added</option><option>A to Z</option></select></label></div></div>
      <div className="library-layout">
        <aside className={`library-sidebar ${mobileFiltersOpen ? "filters-open" : ""}`}><div className="sidebar-heading"><span>COLLECTIONS</span><button className="sidebar-close" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters"><X size={15} /></button></div><button className={`category-filter ${selectedCategory === "All components" ? "active" : ""}`} onClick={() => { setCategory("All components"); setMobileFiltersOpen(false); }}><span className="filter-glyph"><SlidersHorizontal size={14} /></span><span>All components</span><small>{components.length}</small></button>{categories.map((category, index) => <button key={category.name} className={`category-filter ${selectedCategory === category.name ? "active" : ""}`} onClick={() => { setCategory(category.name as ComponentCategory); setMobileFiltersOpen(false); }}><span className={`filter-index filter-index-${index}`}>0{index + 1}</span><span>{category.name}</span><small>{category.count}</small></button>)}<div className="sidebar-note"><span className="sidebar-note-icon"><ArrowUpRight size={14} /></span><span>Built for developers,<br />designers & daydreamers.</span></div></aside>
        <section className="library-results"><div className="results-meta"><span>{selectedCategory === "All components" ? "ALL COMPONENTS" : selectedCategory.toUpperCase()} <i /> {query ? `RESULTS FOR “${query}”` : "READY WHEN YOU ARE"}</span><span>{filtered.length.toString().padStart(2, "0")} COMPONENTS</span></div>{filtered.length ? <div className="component-grid library-grid">{filtered.map((component, index) => <motion.div key={component.slug} initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }} whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : (index % 4) * 0.055, ease: "easeOut" }}><ComponentCard component={component} /></motion.div>)}</div> : <div className="empty-state"><span className="empty-icon"><Search size={20} /></span><h2>Nothing here just yet.</h2><p>Try a different search, or explore one of our collections.</p><button className="button-quiet" onClick={() => { setParams({}); setMobileFiltersOpen(false); }}>Clear filters <X size={14} /></button></div>}</section>
      </div>
    </main>
  );
}
