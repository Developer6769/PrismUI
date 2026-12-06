import { cn } from "../../../utils/cn";
import { DEyebrow } from "../kit/DEyebrow";
import { highlight } from "../classes";
import { statData } from "../data/statData";
import { useDemo } from "../context/useDemo";

export function StatsDemo() {
  const { step } = useDemo();
  return (
    <div className="grid w-full max-w-xl grid-cols-3 gap-2 @sm:gap-3">
      {statData.map(({ label, values, change }, index) => (
        <article key={label} className={cn("rounded-xl border border-d-line bg-d-bg p-3 transition @sm:p-4", highlight(step === index))}>
          <DEyebrow className="text-[9px] @sm:text-[10px]">{label}</DEyebrow>
          <strong key={step} className="mt-2 block animate-fade-up text-lg font-medium tracking-tight @sm:text-2xl">{values[step]}</strong>
          <small className="text-xs text-d-muted"><span className="text-emerald-400">{change.split(" ")[0]}</span> {change.split(" ").slice(1).join(" ")}</small>
        </article>
      ))}
    </div>
  );
}
