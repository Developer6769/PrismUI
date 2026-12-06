import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import TemplateThumb from "../../components/templates/TemplateThumb";
import type { Template } from "../../types/Template";

export function TemplateCard({ template, index }: { template: Template; index: number }) {
  return (
    <article key={template.slug} className="group overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-xl hover:shadow-black/20">
      <div className="relative border-b border-line">
        <TemplateThumb kind={template.kind} />
        <Link to={`/templates/${template.slug}`} aria-label={`Preview ${template.title}`} className="absolute inset-0" />
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">{String(index + 1).padStart(2, "0")}</span>
        <span className="pointer-events-none absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white text-black opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={15} /></span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div><span className="text-xs font-medium text-accent">{template.category}</span><h2 className="mt-1 text-xl font-medium tracking-tight">{template.title}</h2></div>
          <span className="inline-flex items-center gap-1 rounded-full bg-tint px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent"><Check size={11} /> Ready to remix</span>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{template.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-4">
          <div className="flex flex-wrap gap-2">{template.tags.map((tag) => <span key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tag}</span>)}</div>
          <Link to={`/templates/${template.slug}`} aria-label={`Explore ${template.title}`} className="text-muted transition hover:text-accent"><ArrowRight size={18} /></Link>
        </div>
      </div>
    </article>
  );
}
