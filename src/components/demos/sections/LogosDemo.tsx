import { cn } from "../../../utils/cn";
import { useDemo } from "../context/useDemo";

export function LogosDemo() {
  const { step } = useDemo();
  return (
    <div className="flex max-w-lg flex-wrap items-center justify-center gap-x-8 gap-y-4">
      {["NORTHSTAR", "Common", "APERTURE", "Fieldwork", "MONO"].map((name, index) => (
        <span key={name} className={cn("text-lg tracking-wide text-d-muted transition", (index === 1 || index === 3) && "font-serif italic", step === index % 3 && "text-d-fg")}>{name}</span>
      ))}
    </div>
  );
}
