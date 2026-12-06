import type { Template } from "../../types/Template";
import TemplatePreview from "../../components/templates/TemplatePreview";
import { viewportPx } from "../../components/workbench/viewportPx";
import { viewportWidths } from "../../components/workbench/viewportWidths";
import { type Viewport } from "../../components/workbench/Viewport";
import { cn } from "../../utils/cn";

export function TemplatePreviewCanvas({ template, viewport }: { template: Template; viewport: Viewport }) {
  return (
    <div className="relative overflow-auto bg-[#0c0c0f] bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:17px_17px] p-4 sm:p-8">
      <span className="mb-3 block text-center text-[10px] font-medium tracking-[.14em] text-white/60">{viewport.toUpperCase()} PREVIEW · {viewportPx[viewport]} PX</span>
      <div className={cn("mx-auto overflow-hidden rounded-lg border border-white/15 shadow-2xl shadow-black/50 transition-[max-width] duration-300", viewportWidths[viewport])}>
        <TemplatePreview kind={template.kind} />
      </div>
    </div>
  );
}
