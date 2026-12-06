import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { components } from "../data/components";
import { REPO_URL } from "../data/site";

interface HeaderProps {
  light: boolean;
  onToggleTheme: () => void;
}

export default function Header({ light, onToggleTheme }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const matches = query.trim() ? components.filter((item) => `${item.name} ${item.category} ${item.description} ${item.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : [];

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

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Prism UI home"><span className="brand-mark"><i /><i /><i /><i /></span><span>Prism<span className="brand-reg">®</span></span></Link>
        <nav className={`main-nav ${mobileOpen ? "mobile-open" : ""}`} aria-label="Main navigation">
          <NavLink to="/components" onClick={() => setMobileOpen(false)}>Components</NavLink>
          <NavLink to="/templates" onClick={() => setMobileOpen(false)}>Templates</NavLink>
          <NavLink to="/docs" onClick={() => setMobileOpen(false)}>Docs</NavLink>
          <a href={REPO_URL} target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>GitHub <ArrowUpRight size={12} /></a>
        </nav>
        <div className="header-actions">
          <div ref={searchWrapRef} className={`header-search-wrap ${searchOpen ? "is-open" : ""}`}>
            {searchOpen && <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && query.trim()) { navigate(`/components?q=${encodeURIComponent(query)}`); setSearchOpen(false); } }} placeholder="Search components..." aria-label="Search components" />}
            <button className="header-icon-button search-trigger" onClick={() => { setSearchOpen(!searchOpen); setQuery(""); if (!searchOpen) window.setTimeout(() => searchRef.current?.focus(), 0); }} aria-label={searchOpen ? "Close search" : "Search components"} aria-expanded={searchOpen}>{searchOpen ? <X size={17} /> : <Search size={17} />}</button>
            {searchOpen && query && <div className="search-results-popover">{matches.length ? matches.map((item) => <button key={item.slug} onClick={() => goToComponent(item.slug)}><span className="search-result-icon"><Search size={14} /></span><span><strong>{item.name}</strong><small>{item.category} · {item.description}</small></span><ArrowRight size={14} /></button>) : <div className="search-empty">No components found for “{query}”</div>}{matches.length > 0 && <Link to={`/components?q=${encodeURIComponent(query)}`} onClick={() => setSearchOpen(false)}>View all results <ArrowRight size={13} /></Link>}</div>}
          </div>
          <button className="header-icon-button theme-toggle" onClick={onToggleTheme} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}>{light ? <Moon size={16} /> : <Sun size={16} />}</button>
          <Link to="/components" className="header-cta">Explore library <ArrowRight size={14} /></Link>
          <button className="header-icon-button mobile-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>{mobileOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
    </header>
  );
}
