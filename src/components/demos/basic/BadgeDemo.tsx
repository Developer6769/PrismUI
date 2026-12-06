import { cn } from "../../../utils/cn";
import { highlight } from "../classes";
import { useDemo } from "../context/useDemo";

export function BadgeDemo() {
  const { step } = useDemo();
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400"><i className="size-1.5 rounded-full bg-emerald-400" />All systems operational</span>
      <span className={cn("rounded-full border border-demo/30 bg-demo/10 px-3 py-1.5 text-xs text-demo transition", highlight(step === 1))}>New release</span>
      <span className="rounded-full border border-d-line bg-d-soft px-3 py-1.5 text-xs text-d-muted">Draft</span>
    </div>
  );
}
