import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { components } from "../../data/components";

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    navigate(`/components?q=${encodeURIComponent(query)}`);
  }

  return (
    <motion.form
      onSubmit={submitSearch}
      className="mt-8 flex h-13 max-w-md items-center gap-3 rounded-full border border-line bg-surface py-1.5 pl-5 pr-1.5 transition focus-within:border-accent"
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}
    >
      <Search size={17} className="text-muted-2" />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${components.length} components…`} aria-label="Search components" className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted-2" />
      <button aria-label="Search" className="grid size-10 place-items-center rounded-full bg-accent text-accent-fg transition hover:brightness-110"><ArrowRight size={17} /></button>
    </motion.form>
  );
}
