import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { LibraryComponent } from "../../types/LibraryComponent";
import { components } from "../../data/components";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function RelatedComponents({ component }: { component: LibraryComponent }) {
  const related = components.filter((item) => item.category === component.category && item.slug !== component.slug).slice(0, 3);
  if (!related.length) return null;

  return (
    <section className="mt-16 border-t border-line pt-10">
      <div className="mb-5 flex items-end justify-between">
        <div><Eyebrow>A few more good things</Eyebrow><h2 className="mt-2 text-2xl font-medium tracking-tight">Keep the good ideas going.</h2></div>
        <Link to="/components" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent">Browse everything <ArrowRight size={14} /></Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {related.map((item) => (
          <Link key={item.slug} to={`/components/${item.slug}`} className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 transition hover:border-accent/40 hover:bg-surface-2">
            <span><span className="block text-xs text-accent">{item.category}</span><strong className="mt-0.5 block text-base font-medium">{item.name}</strong></span>
            <ArrowUpRight size={15} className="text-muted-2 transition group-hover:text-accent" />
          </Link>
        ))}
      </div>
    </section>
  );
}
