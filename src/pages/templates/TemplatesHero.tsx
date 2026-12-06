import { Layers3 } from "lucide-react";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { PageHero } from "../../components/ui/PageHero";

export function TemplatesHero() {
  return (
    <>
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
    </>
  );
}
