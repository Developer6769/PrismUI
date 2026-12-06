import { ArrowRight, ArrowUpRight, Check, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import { templates } from "../data/templates";
import TemplateThumb from "../components/templates/TemplateThumb";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Eyebrow } from "../components/ui/Eyebrow";
import { PageHero } from "../components/ui/PageHero";
import { container } from "../classes/container";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function TemplatesPage() {
  useDocumentTitle("Templates");
  return (
    <main className={`${container} pb-8`}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Templates" }]} />
      <PageHero
        eyebrow="Start somewhere good"
        title="Good ideas,"
        accent="ready to go."
        aside={
          <div className="flex max-w-xs items-start gap-3 rounded-xl border border-line bg-surface p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-tint text-accent"><Layers3 size={17} /></span>
            <span className="text-sm"><strong className="block font-medium">Thoughtful by design.</strong><small className="text-xs leading-5 text-muted">Every template is fully responsive, easy to customize, and yours to remix.</small></span>
          </div>
        }
      >
        Complete starting points for your next big thing. Take a little inspiration. Make it entirely yours.
      </PageHero>

      <div className="flex items-center justify-between py-5 text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
        <span>The starter collection · {String(templates.length).padStart(2, "0")} templates</span>
        <span className="hidden items-center gap-1 sm:inline-flex">Designed to get you there <ArrowUpRight size={13} /></span>
      </div>

      <section className="grid gap-5 md:grid-cols-2">
        {templates.map((template, index) => (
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
        ))}
      </section>

      <section className="mt-20 rounded-2xl border border-line bg-surface px-6 py-16 text-center">
        <Eyebrow>A little less blank canvas</Eyebrow>
        <h2 className="mt-4 text-4xl font-medium leading-tight tracking-tight">Start with a spark.<br /><span className="font-serif font-normal italic text-accent-soft">See where it takes you.</span></h2>
        <p className="mt-3 text-muted">Everything here is a beginning, not a boundary.</p>
        <ButtonLink to="/components" className="mt-7">Explore individual components <ArrowRight size={15} /></ButtonLink>
      </section>
    </main>
  );
}
