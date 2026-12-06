import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function TimelineDemo() {
  const [active] = useAuto((step) => step);
  const times = ["Monday, 10:24 AM", "Wednesday, 3:10 PM", "Friday, 11:00 AM"];
  return (
    <ol className="grid w-full max-w-xs gap-0">
      {["Brief approved", "Concepts shared", "Final review"].map((item, index) => (
        <li key={item} className="relative flex gap-4 pb-6 last:pb-0">
          {index < 2 && <i className={cn("absolute left-[7px] top-4 h-full w-px", index < active ? "bg-demo" : "bg-d-line")} />}
          <span className={cn("relative mt-1 size-4 shrink-0 rounded-full border-2 transition", index <= active ? "border-demo bg-demo" : "border-d-line bg-d-bg")} />
          <div className="text-sm"><strong className="block font-medium">{item}</strong><small className="text-xs text-d-muted">{index <= active ? times[index] : "Coming up next"}</small></div>
        </li>
      ))}
    </ol>
  );
}
