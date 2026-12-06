import { CircleHelp } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useDemo } from "../context/useDemo";

export function TooltipDemo() {
  const { step } = useDemo();
  return (
    <button className="group relative inline-flex items-center gap-2 rounded-demo border border-d-line bg-d-bg px-4 py-2.5 text-sm">
      A little more context <CircleHelp size={16} className="text-d-muted" />
      <span role="tooltip" className={cn("pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-d-fg px-3 py-1.5 text-xs text-d-stage opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100", step === 1 && "opacity-100")}>Your changes are saved automatically.</span>
    </button>
  );
}
