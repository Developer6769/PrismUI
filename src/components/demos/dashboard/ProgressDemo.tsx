import { progressValues } from "../data/progressValues";
import { useDemo } from "../context/useDemo";

export function ProgressDemo() {
  const { step } = useDemo();
  const bars = [["Product launch", progressValues[step]], ["Brand system", 92], ["Research", 43]] as const;
  return (
    <div className="grid w-full max-w-xs gap-4">
      {bars.map(([name, value]) => (
        <div key={name} className="grid gap-2 text-sm">
          <span className="flex justify-between"><strong className="font-medium">{name}</strong><small className="text-d-muted">{value}%</small></span>
          <i className="block h-2 overflow-hidden rounded-full bg-d-soft"><b className="block h-full rounded-full bg-demo transition-[width] duration-700" style={{ width: `${value}%` }} /></i>
        </div>
      ))}
    </div>
  );
}
