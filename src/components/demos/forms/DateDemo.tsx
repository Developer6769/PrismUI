import { cn } from "../../../utils/cn";
import { field } from "../classes";
import { useAuto } from "../context/useAuto";
import { label } from "./classes";

export function DateDemo() {
  const dates = ["2026-12-18", "2026-12-22", "2026-12-29"];
  const [value, setValue] = useAuto((step) => dates[step]);
  return (
    <label className={cn(label, "w-full max-w-xs")}>Due date
      <input type="date" value={value} onChange={(event) => setValue(event.target.value)} className={cn(field, "[color-scheme:inherit]")} />
    </label>
  );
}
