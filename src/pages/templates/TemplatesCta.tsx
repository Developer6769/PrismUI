import { ArrowRight } from "lucide-react";
import { ButtonLink } from "../../components/ui/ButtonLink";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function TemplatesCta() {
  return (
    <section className="mt-20 rounded-2xl border border-line bg-surface px-6 py-16 text-center">
      <Eyebrow>A little less blank canvas</Eyebrow>
      <h2 className="mt-4 text-4xl font-medium leading-tight tracking-tight">Start with a spark.<br /><span className="font-serif font-normal italic text-accent-soft">See where it takes you.</span></h2>
      <p className="mt-3 text-muted">Everything here is a beginning, not a boundary.</p>
      <ButtonLink to="/components" className="mt-7">Explore individual components <ArrowRight size={15} /></ButtonLink>
    </section>
  );
}
