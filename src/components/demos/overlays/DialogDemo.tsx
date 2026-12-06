import { CircleHelp } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DButton } from "../kit/DButton";
import { DEyebrow } from "../kit/DEyebrow";
import { panel } from "../classes";
import { useAuto } from "../context/useAuto";

export function DialogDemo({ destructive }: { destructive?: boolean }) {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <div className={cn(panel, "grid gap-3 shadow-2xl")}>
      <span className="grid size-9 place-items-center rounded-lg bg-demo/15 text-demo"><CircleHelp size={17} /></span>
      <DEyebrow>{done ? "Action complete" : destructive ? "Are you sure?" : "Quick note"}</DEyebrow>
      <h3 key={String(done)} className="animate-fade-up text-xl font-medium tracking-tight">{done ? (destructive ? "Member removed." : "Note saved.") : destructive ? "Remove this member?" : "A thought worth keeping."}</h3>
      <p key={`p${done}`} className="animate-fade-up text-sm text-d-muted">{done ? "Everything is up to date." : destructive ? "They’ll lose access to this workspace and its projects." : "Capture a small idea before it gets away."}</p>
      <div className="mt-2 flex justify-end gap-2">
        <DButton kind="secondary" onClick={() => setDone(false)}>Cancel</DButton>
        <DButton kind={destructive && !done ? "danger" : "primary"} onClick={() => setDone(true)}>{done ? "Done" : destructive ? "Remove member" : "Save note"}</DButton>
      </div>
    </div>
  );
}
