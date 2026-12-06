import { cn } from "../../../utils/cn";
import { field } from "../classes";
import { useAuto } from "../context/useAuto";

export function SelectDemo() {
  const options = ["Northstar Studio", "Common Ground", "Fieldwork Studio"];
  const [workspace, setWorkspace] = useAuto((step) => options[step]);
  return (
    <label className="grid w-full max-w-xs gap-2 text-sm"><span className="text-d-muted">Workspace</span>
      <select value={workspace} onChange={(event) => setWorkspace(event.target.value)} className={cn(field, "appearance-none bg-[length:12px] pr-8")}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
