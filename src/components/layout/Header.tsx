import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { components } from "../../data/components";
import { REPO_URL } from "../../data/site";
import Brand from "../brand/Brand";
import { buttonClass } from "../../classes/buttonClass";
import { cn } from "../../utils/cn";
import { container } from "../../classes/container";

interface HeaderProps {
  light: boolean;
  onToggleTheme: () => void;
}

const iconButton = "grid size-9 place-items-center rounded-lg text-muted transition hover:bg-surface-3 hover:text-fg";
const navLink = "rounded-lg px-3 py-2 text-sm text-muted transition hover:text-fg";

export default function Header({ light, onToggleTheme }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? components.filter((item) => `${item.name} ${item.category} ${item.description} ${item.tags.join(" ")}`.toLowerCase().includes(needle)).slice(0, 5)
    : [];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        window.setTimeout(() => searchRef.current?.focus(), 0);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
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
    setMobileOpen(false);
  }

  const navClass = ({ isActive }: { isActive: boolean }) => cn(navLink, isActive && "text-fg");

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/85 backdrop-blur-xl">
      <div className={cn(container, "flex h-16 items-center justify-between gap-4")}>
        <Brand />

        <nav
          aria-label="Main navigation"
          className={cn(
            "md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0",
            mobileOpen ? "absolute inset-x-0 top-16 flex flex-col border-b border-line bg-page px-5 pb-4 pt-2" : "hidden",
          )}
        >
          <NavLink to="/components" className={navClass} onClick={() => setMobileOpen(false)}>Components</NavLink>
          <NavLink to="/templates" className={navClass} onClick={() => setMobileOpen(false)}>Templates</NavLink>
          <NavLink to="/docs" className={navClass} onClick={() => setMobileOpen(false)}>Docs</NavLink>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className={cn(navLink, "inline-flex items-center gap-1")} onClick={() => setMobileOpen(false)}>
            GitHub <ArrowUpRight size={12} />
          </a>
        </nav>

        <div className="flex items-center gap-1.5">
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

            {searchOpen && query && (
              <div className="absolute right-0 top-11 z-40 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/30">
                {matches.length ? (
                  matches.map((item) => (
                    <button key={item.slug} onClick={() => goToComponent(item.slug)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-surface-3">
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
                  <Link to={`/components?q=${encodeURIComponent(query)}`} onClick={() => setSearchOpen(false)} className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-accent transition hover:bg-surface-3">
                    View all results <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            )}
          </div>

          <button className={iconButton} onClick={onToggleTheme} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}>
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <Link to="/components" className={buttonClass("secondary", "h-9 max-sm:hidden")}>Explore library <ArrowRight size={14} /></Link>
          <button className={cn(iconButton, "md:hidden")} onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
