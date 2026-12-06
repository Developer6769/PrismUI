import { ArrowUpRight, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";

import { categoryDescriptions } from "../../data/categoryDescriptions";
import { categories } from "../../data/categories";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { container } from "../../classes/container";

export function CollectionsSection() {
  return (
    <section className={`${container} border-t border-line py-20`}>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Find your building block</Eyebrow>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-fg sm:text-4xl">Start with a feeling.</h2>
        </div>
        <span className="inline-flex items-center gap-2 text-sm text-muted"><Layers3 size={14} /> {categories.length} collections</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => (
          <Link key={category.name} to={`/components?category=${encodeURIComponent(category.name)}`} className="group flex min-h-44 flex-col rounded-xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2">
            <span className="flex items-center justify-between text-xs text-muted-2"><span className="font-mono text-accent">0{index + 1}</span><ArrowUpRight size={14} className="transition group-hover:text-accent" /></span>
            <span className="mt-6 text-xl font-medium tracking-tight text-fg">{category.name}</span>
            <span className="mt-2 flex-1 text-sm leading-6 text-muted">{categoryDescriptions[category.name]}</span>
            <span className="mt-4 flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted-2"><span>{String(category.count).padStart(2, "0")} components</span><span className="transition group-hover:text-accent">Explore</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
