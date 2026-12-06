import { ChevronRight } from "lucide-react";
import { cn } from "../../../utils/cn";
import { highlight } from "../classes";
import { useDemo } from "../context/useDemo";

export function BreadcrumbDemo() {
  const { step } = useDemo();
  const crumb = (label: string, on: boolean) => <a className={cn("rounded-md px-1 transition", on ? "text-d-fg" : "text-d-muted", highlight(on))}>{label}</a>;
  return (
    <nav aria-label="Example breadcrumb" className="flex items-center gap-2 text-sm">
      {crumb("Workspace", step === 1)}<ChevronRight size={14} className="text-d-muted" />{crumb("Projects", step === 2)}<ChevronRight size={14} className="text-d-muted" /><strong className="font-medium">Website refresh</strong>
    </nav>
  );
}
