import type { ReactNode } from "react";
import type { Viewport } from "./Viewport";
import type { WorkbenchTab } from "./WorkbenchTab";
import { CopyButton } from "./CopyButton";
import { ViewportSwitcher } from "./ViewportSwitcher";
import { WorkbenchTabs } from "./WorkbenchTabs";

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
        <WorkbenchTabs tab={tab} onTab={onTab} />
        <div className="flex items-center gap-2">
          {tab === "preview" && <ViewportSwitcher viewport={viewport} onViewport={onViewport} />}
          <CopyButton copied={copied} onCopy={onCopy} />
        </div>
      </div>
      {children}
    </section>
  );
}
