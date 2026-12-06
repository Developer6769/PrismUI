import { ChevronDown } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function Disclosure({ items }: { items: Array<[string, string]> }) {
  const [open, setOpen] = useAuto((step) => step % 2);
  return (
    <div className="grid w-full max-w-sm divide-y divide-d-line rounded-xl border border-d-line bg-d-bg">
      {items.map(([question, answer], index) => (
        <div key={question} className="px-4">
          <button onClick={() => setOpen(open === index ? 2 : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-medium">{question}<ChevronDown size={14} className={cn("shrink-0 text-d-muted transition", open === index && "rotate-180")} /></button>
          {open === index && <p className="animate-fade-up pb-4 text-sm text-d-muted">{answer}</p>}
        </div>
      ))}
    </div>
  );
}
