import { components } from "../../data/components";
import ComponentCard from "../../components/library/ComponentCard";
import { container } from "../../classes/container";

import { SectionHeading } from "./SectionHeading";

export function RecentSection() {
  const recent = components.filter((item) => item.added).slice(0, 3);

  return (
    <section className={`${container} border-t border-line py-20`}>
      <SectionHeading eyebrow="Fresh from the studio" title="Just added, just right." copy="New ideas for whatever you’re making next. Freshly polished and ready to go." to="/components" linkLabel="Browse the library" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recent.map((component) => <ComponentCard component={component} key={component.slug} />)}
      </div>
    </section>
  );
}
