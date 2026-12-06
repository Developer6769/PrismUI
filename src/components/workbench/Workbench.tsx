import type { ReactNode } from "react";
import { Check, Code2, Copy, Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "../../utils/cn";
import type { Viewport } from "./Viewport";
import type { WorkbenchTab } from "./WorkbenchTab";

const tabClass = (active: boolean) => cn(
  "inline-flex h-full items-center gap-2 border-b-2 px-1 text-sm transition",
  active ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
);

const viewportIcons = { desktop: Monitor, tablet: Tablet, mobile: Smartphone } as const;

interface WorkbenchProps {
  tab: WorkbenchTab;
  onTab: (tab: WorkbenchTab) => void;
  viewport: Viewport;
  onViewport: (viewport: Viewport) => void;
  copied: boolean;
  onCopy: () => void;
  children: ReactNode;
}

export function Workbench({ tab, onTab, viewport, onViewport, copied, onCopy, children }: WorkbenchProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex h-12 items-center justify-between gap-3 border-b border-line px-3 sm:px-4">
        <div className="flex h-full gap-5">
          <button className={tabClass(tab === "preview")} aria-pressed={tab === "preview"} onClick={() => onTab("preview")}><Monitor size={14} /> Preview</button>
          <button className={tabClass(tab === "code")} aria-pressed={tab === "code"} onClick={() => onTab("code")}><Code2 size={14} /> Code</button>
        </div>
        <div className="flex items-center gap-2">
          {tab === "preview" && (
            <div className="flex rounded-lg border border-line bg-surface-2 p-0.5">
              {(Object.keys(viewportIcons) as Viewport[]).map((name) => {
                const Icon = viewportIcons[name];
                return (
                  <button key={name} aria-label={`${name[0].toUpperCase()}${name.slice(1)} preview`} aria-pressed={viewport === name} onClick={() => onViewport(name)}
                    className={cn("grid size-7 place-items-center rounded-md transition", viewport === name ? "bg-surface-3 text-fg" : "text-muted hover:text-fg")}>
                    <Icon size={14} />
                  </button>
                );
              })}
            </div>
          )}
          <button onClick={onCopy} aria-label="Copy code" className="inline-flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-sm text-muted transition hover:border-muted-2 hover:text-fg">
            {copied ? <Check size={14} /> : <Copy size={14} />}<span className="hidden sm:inline">{copied ? "Copied" : "Copy code"}</span>
          </button>
        </div>
      </div>
      {children}
    </section>
  );
}
