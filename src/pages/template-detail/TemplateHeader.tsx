import { Check } from "lucide-react";

import type { Template } from "../../types/Template";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function TemplateHeader({ template }: { template: Template }) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Templates", to: "/templates" }, { label: template.title }]} />
      <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Eyebrow dot>{template.category} template</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.045em]">{template.title}<span className="text-accent">.</span></h1>
          <p className="mt-4 text-base leading-7 text-muted">{template.description}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-tint px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-accent md:self-auto"><Check size={12} /> Ready to remix</span>
      </section>
    </>
  );
}
