import { useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "../../utils/cn";
import { docsSections } from "./docsSections";

export function DocsNav() {
  const [active, setActive] = useState("Installation");

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <span className="mb-3 block px-3 text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">Getting started</span>
      <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Documentation sections">
        {docsSections.map((section) => (
          <button
            key={section}
            onClick={() => { setActive(section); document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}
            className={cn("whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition", active === section ? "bg-tint font-medium text-accent" : "text-muted hover:bg-surface-3 hover:text-fg")}
          >
            {section}
          </button>
        ))}
      </nav>
      <div className="mt-6 hidden items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm lg:flex">
        <Sparkles size={15} className="mt-0.5 text-accent" />
        <span>Made for makers.<small className="mt-1 block text-xs text-muted">Built with a little more care.</small></span>
      </div>
    </aside>
  );
}
