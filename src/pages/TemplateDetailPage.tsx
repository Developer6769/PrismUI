import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useParams } from "react-router-dom";
import { templates } from "../data/templates";
import TemplatePreview from "../components/templates/TemplatePreview";
import CodeBlock from "../components/code/CodeBlock";
import { NotFoundView } from "../components/feedback/NotFoundView";
import { Workbench } from "../components/workbench/Workbench";
import { viewportPx } from "../components/workbench/viewportPx";
import { viewportWidths } from "../components/workbench/viewportWidths";
import { type Viewport } from "../components/workbench/Viewport";
import { type WorkbenchTab } from "../components/workbench/WorkbenchTab";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { Eyebrow } from "../components/ui/Eyebrow";
import { cn } from "../utils/cn";
import { container } from "../classes/container";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getTemplateCode } from "../utils/templateCode";

export default function TemplateDetailPage() {
  const { slug } = useParams();
  return <TemplateDetailPageContent key={slug} slug={slug} />;
}

function TemplateDetailPageContent({ slug }: { slug?: string }) {
  const template = templates.find((item) => item.slug === slug);
  useDocumentTitle(template?.title ?? "Template not found");
  const [tab, setTab] = useState<WorkbenchTab>("preview");
  const [viewport, setViewport] = useState<Viewport>(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 600px)").matches ? "mobile" : "desktop",
  );
  const { copied, copy } = useCopyToClipboard();

  if (!template) return <NotFoundView eyebrow="Nothing to see here" title="That template" accent="isn’t here yet." to="/templates" label="Back to templates" />;
  const code = getTemplateCode(template);

  return (
    <main className={`${container} pb-8`}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Templates", to: "/templates" }, { label: template.title }]} />
      <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Eyebrow dot>{template.category} template</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.045em]">{template.title}<span className="text-accent">.</span></h1>
          <p className="mt-4 text-base leading-7 text-muted">{template.description}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-tint px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-accent md:self-auto"><Check size={12} /> Ready to remix</span>
      </section>

      <Workbench tab={tab} onTab={setTab} viewport={viewport} onViewport={setViewport} copied={copied} onCopy={() => void copy(code)}>
        {tab === "preview" ? (
          <div className="relative overflow-auto bg-[#0c0c0f] bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:17px_17px] p-4 sm:p-8">
            <span className="mb-3 block text-center text-[10px] font-medium tracking-[.14em] text-white/35">{viewport.toUpperCase()} PREVIEW · {viewportPx[viewport]} PX</span>
            <div className={cn("mx-auto overflow-hidden rounded-lg border border-white/15 shadow-2xl shadow-black/50 transition-[max-width] duration-300", viewportWidths[viewport])}>
              <TemplatePreview kind={template.kind} />
            </div>
          </div>
        ) : <CodeBlock code={code} filename={`${template.slug}.tsx`} />}
      </Workbench>

      <section className="mt-12 rounded-2xl border border-line bg-surface p-8 sm:p-10">
        <Eyebrow><ArrowUpRight size={12} /> Make it yours</Eyebrow>
        <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight">A considered starting point.<br /><span className="font-serif font-normal italic text-accent-soft">Your own good idea from here.</span></h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">Change the copy, make the colors feel like home, and add the pieces your product needs. Every part is ready for you to remix.</p>
        <div className="mt-5 flex flex-wrap gap-2">{template.tags.map((tag) => <span key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tag}</span>)}</div>
      </section>
    </main>
  );
}
