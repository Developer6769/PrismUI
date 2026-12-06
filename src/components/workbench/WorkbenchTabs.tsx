import { Code2, Monitor } from "lucide-react";
import { cn } from "../../utils/cn";
import type { WorkbenchTab } from "./WorkbenchTab";

const tabClass = (active: boolean) => cn(
  "inline-flex h-full items-center gap-2 border-b-2 px-1 text-sm transition",
  active ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
);

interface WorkbenchTabsProps {
  tab: WorkbenchTab;
  onTab: (tab: WorkbenchTab) => void;
}

export function WorkbenchTabs({ tab, onTab }: WorkbenchTabsProps) {
  return (
    <div className="flex h-full gap-5">
      <button className={tabClass(tab === "preview")} aria-pressed={tab === "preview"} onClick={() => onTab("preview")}><Monitor size={14} /> Preview</button>
      <button className={tabClass(tab === "code")} aria-pressed={tab === "code"} onClick={() => onTab("code")}><Code2 size={14} /> Code</button>
    </div>
  );
}
