import { ArrowUpRight } from "lucide-react";

import type { Template } from "../../types/Template";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function TemplateRemixNote({ template }: { template: Template }) {
  return (
    <section className="mt-12 rounded-2xl border border-line bg-surface p-8 sm:p-10">
      <Eyebrow><ArrowUpRight size={12} /> Make it yours</Eyebrow>
      <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight">A considered starting point.<br /><span className="font-serif font-normal italic text-accent-soft">Your own good idea from here.</span></h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-muted">Change the copy, make the colors feel like home, and add the pieces your product needs. Every part is ready for you to remix.</p>
      <div className="mt-5 flex flex-wrap gap-2">{template.tags.map((tag) => <span key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tag}</span>)}</div>
    </section>
  );
}
