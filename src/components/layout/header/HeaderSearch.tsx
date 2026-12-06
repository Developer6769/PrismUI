import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { components } from "../../../data/components";
import { componentSearchText } from "../../../utils/componentSearchText";

import { SearchResults } from "./SearchResults";
import { iconButton } from "./iconButton";

export function HeaderSearch({ onNavigate }: { onNavigate: () => void }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const needle = query.trim().toLowerCase();
  const matches = needle ? components.filter((item) => componentSearchText(item).includes(needle)).slice(0, 5) : [];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        window.setTimeout(() => searchRef.current?.focus(), 0);
      }
      if (event.key === "Escape") setSearchOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target as Node)) setSearchOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  function goToComponent(slug: string) {
    navigate(`/components/${slug}`);
    setQuery("");
    setSearchOpen(false);
    onNavigate();
  }

  return (
    <div ref={searchWrapRef} className="relative flex items-center">
      {searchOpen && (
        <input
          ref={searchRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && query.trim()) {
              navigate(`/components?q=${encodeURIComponent(query)}`);
              setSearchOpen(false);
            }
          }}
          placeholder="Search components…"
          aria-label="Search components"
          className="mr-1 h-9 w-40 rounded-lg border border-line bg-surface px-3 text-sm text-fg outline-none placeholder:text-muted-2 focus:border-accent sm:w-60"
        />
      )}
      <button
        className={iconButton}
        onClick={() => {
          setSearchOpen(!searchOpen);
          setQuery("");
          if (!searchOpen) window.setTimeout(() => searchRef.current?.focus(), 0);
        }}
        aria-label={searchOpen ? "Close search" : "Search components"}
        aria-expanded={searchOpen}
      >
        {searchOpen ? <X size={17} /> : <Search size={17} />}
      </button>

      {searchOpen && query && <SearchResults query={query} matches={matches} onPick={goToComponent} onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
