import type { LibraryComponent } from "../../types/LibraryComponent";
import ComponentDemo from "../../components/demos/ComponentDemo";
import { viewportPx } from "../../components/workbench/viewportPx";
import { viewportWidths } from "../../components/workbench/viewportWidths";
import { type Viewport } from "../../components/workbench/Viewport";
import { cn } from "../../utils/cn";

interface PreviewCanvasProps {
  component: LibraryComponent;
  viewport: Viewport;
  light: boolean;
  accent: string;
  radius: number;
  variation: string;
}

export function PreviewCanvas({ component, viewport, light, accent, radius, variation }: PreviewCanvasProps) {
  return (
    <div className={cn(
      `viewport-${viewport}`,
      "relative flex min-h-[26rem] items-center justify-center overflow-hidden p-6 transition-colors sm:p-10",
      "bg-[#0c0c0f] bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:17px_17px]",
      light && "light-canvas bg-[#f0eef2] bg-[radial-gradient(#2118300d_1px,transparent_1px)]",
    )}>
      <span className={cn("absolute right-4 top-3 text-[10px] font-medium tracking-[.14em]", light ? "text-black/40" : "text-white/60")}>{viewportPx[viewport]} PX</span>
      <div className={cn("preview-frame mx-auto transition-[max-width] duration-300", viewportWidths[viewport])}>
        <ComponentDemo kind={component.kind} accent={accent} radius={radius} light={light} variation={variation} />
      </div>
    </div>
  );
}
