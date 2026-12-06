import { Check } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function StepperDemo() {
  const [active, setActive] = useAuto((step) => step);
  const steps = ["Details", "Review", "Finish"];
  return (
    <ol className="flex w-full max-w-sm items-center">
      {steps.map((item, index) => (
        <li key={item} onClick={() => setActive(index)} className="flex flex-1 cursor-pointer items-center last:flex-none">
          <span className="flex flex-col items-center gap-2 text-xs">
            <span className={cn("grid size-8 place-items-center rounded-full border text-xs font-medium transition", index <= active ? "border-demo bg-demo text-[#17141f]" : "border-d-line text-d-muted")}>{index < active ? <Check size={13} /> : index + 1}</span>
            <strong className={cn("font-medium", index <= active ? "text-d-fg" : "text-d-muted")}>{item}</strong>
          </span>
          {index < steps.length - 1 && <i className={cn("mx-2 mb-6 h-px flex-1 transition", index < active ? "bg-demo" : "bg-d-line")} />}
        </li>
      ))}
    </ol>
  );
}
