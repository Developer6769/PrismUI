import { useState } from "react";
import { Check } from "lucide-react";
import { useAuto } from "../context/useAuto";

export function CheckboxDemo() {
  const [first, setFirst] = useAuto((step) => step % 2 === 0);
  const [second, setSecond] = useState(false);
  const row = (checked: boolean, onChange: (value: boolean) => void, title: string, note: string) => (
    <label className="flex cursor-pointer items-start gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="peer sr-only" />
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-d-line bg-d-bg text-transparent transition peer-checked:border-demo peer-checked:bg-demo peer-checked:text-[#17141f] peer-focus-visible:outline-2 peer-focus-visible:outline-demo"><Check size={13} /></span>
      <span>{title}<small className="block text-xs text-d-muted">{note}</small></span>
    </label>
  );
  return <div className="grid w-full max-w-xs gap-4">{row(first, setFirst, "Product updates", "News, releases, and a little inspiration.")}{row(second, setSecond, "Team activity", "When something changes in your workspace.")}</div>;
}
