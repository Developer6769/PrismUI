import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { LibraryComponent } from "../../types/LibraryComponent";
import { CopyCodeButton } from "./CopyCodeButton";
import { LazyPreview } from "./LazyPreview";

export default function ComponentCard({ component }: { component: LibraryComponent }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-xl hover:shadow-black/20">
      <LazyPreview kind={component.kind} />
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium text-accent">{component.category}</span>
        <h3 className="mt-1 text-base font-medium tracking-tight text-fg">{component.name}</h3>
        <p className="mb-4 mt-2 flex-1 text-sm leading-6 text-muted">{component.description}</p>
        <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs">
          <Link className="inline-flex items-center gap-1.5 text-muted transition hover:text-accent" to={`/components/${component.slug}`}>
            View component <ArrowUpRight size={14} />
          </Link>
          <CopyCodeButton component={component} />
        </div>
      </div>
    </article>
  );
}
