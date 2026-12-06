import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { PROJECT_CREATED } from "../../data/site";
import { formatDate } from "../../utils/formatDate";
import type { LibraryComponent } from "../../types/LibraryComponent";
import { components } from "../../data/components";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { Eyebrow } from "../../components/ui/Eyebrow";

import { CopyForAiButton } from "./CopyForAiButton";

export function DetailHeader({ component }: { component: LibraryComponent }) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Components", to: "/components" }, { label: component.name }]} />
      <Link to="/components" className="mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-muted transition hover:text-fg"><ArrowLeft size={14} /> All components</Link>

      <section className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Eyebrow dot>{component.category} component</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.045em]">{component.name}<span className="text-accent">.</span></h1>
          <p className="mt-4 text-base leading-7 text-muted">{component.description}</p>
          <CopyForAiButton component={component} />
        </div>
        <div className="hidden text-right text-[11px] uppercase tracking-[.14em] text-muted-2 md:block">
          <span>Prism component</span>
          <strong className="block text-2xl font-medium tracking-normal text-fg">No. {String(components.indexOf(component) + 1).padStart(3, "0")}</strong>
          <span>Created {formatDate(PROJECT_CREATED)}</span>
        </div>
      </section>
    </>
  );
}
