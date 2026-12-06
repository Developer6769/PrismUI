import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function RadioDemo() {
  const [active, setActive] = useAuto((step) => step);
  return (
    <div className="grid w-full max-w-xs gap-2 text-sm">
      <span className="mb-1 text-d-muted">Plan cadence</span>
      {["Monthly", "Quarterly", "Yearly"].map((item, index) => (
        <label key={item} className={cn("flex cursor-pointer items-center gap-3 rounded-demo border px-3.5 py-2.5 transition", active === index ? "border-demo bg-demo/10" : "border-d-line bg-d-bg hover:bg-d-soft")}>
          <input type="radio" name="plan" checked={active === index} onChange={() => setActive(index)} className="sr-only" />
          <span className={cn("grid size-4 place-items-center rounded-full border", active === index ? "border-demo" : "border-d-line")}>{active === index && <i className="size-2 rounded-full bg-demo" />}</span>
          <span className="flex-1">{item}</span>
          {index === 2 && <small className="text-xs text-demo">Save 20%</small>}
        </label>
      ))}
    </div>
  );
}
