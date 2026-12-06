import { ChevronDown } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function DropdownDemo() {
  const [open, setOpen] = useAuto((step) => step === 1);
  return (
    <div className="relative min-h-44 w-52">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between rounded-demo border border-d-line bg-d-bg px-3.5 py-2.5 text-sm">More actions <ChevronDown size={14} className={cn("transition", open && "rotate-180")} /></button>
      {open && (
        <div className="absolute inset-x-0 top-12 grid animate-pop gap-0.5 rounded-xl border border-d-line bg-d-bg p-1.5 text-sm shadow-xl">
          {["Duplicate project", "Share with team", "Move to archive"].map((item) => <button key={item} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-left transition hover:bg-d-soft">{item}</button>)}
        </div>
      )}
    </div>
  );
}
