import { ArrowUpRight } from "lucide-react";
import { templates } from "../../data/templates";

export function TemplatesCount() {
  return (
    <div className="flex items-center justify-between py-5 text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
      <span>The starter collection · {String(templates.length).padStart(2, "0")} templates</span>
      <span className="hidden items-center gap-1 sm:inline-flex">Designed to get you there <ArrowUpRight size={13} /></span>
    </div>
  );
}
