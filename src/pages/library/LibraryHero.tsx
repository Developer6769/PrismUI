import { components } from "../../data/components";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { PageHero } from "../../components/ui/PageHero";

export function LibraryHero() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Components" }]} />
      <PageHero
        eyebrow="The component library"
        title="Small details."
        accent="Big difference."
        aside={
          <div className="text-left md:text-right">
            <span className="text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">The library</span>
            <strong className="block text-5xl font-medium tracking-tight text-fg">{components.length.toString().padStart(3, "0")}</strong>
            <small className="text-xs uppercase tracking-[.14em] text-muted-2">Components &amp; counting</small>
          </div>
        }
      >
        Thoughtful building blocks for the things you can’t wait to make. Pick one, make it yours, make something good.
      </PageHero>
    </>
  );
}
