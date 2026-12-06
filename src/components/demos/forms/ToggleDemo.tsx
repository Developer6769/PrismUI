import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function ToggleDemo() {
  const [on, setOn] = useAuto((step) => step % 2 === 0);
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-xl border border-d-line bg-d-bg p-4 text-sm">
      <div><strong className="block font-medium">Weekly digest</strong><small className="text-xs text-d-muted">A thoughtful summary, every Monday.</small></div>
      <button role="switch" aria-checked={on} aria-label="Weekly digest" onClick={() => setOn(!on)} className={cn("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-demo" : "bg-d-soft")}>
        <span className={cn("absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} />
      </button>
    </div>
  );
}
