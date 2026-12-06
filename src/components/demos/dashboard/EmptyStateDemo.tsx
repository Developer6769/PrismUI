import { ArrowRight, Folder } from "lucide-react";
import { DButton } from "../kit/DButton";
import { useAuto } from "../context/useAuto";

export function EmptyStateDemo() {
  const [created, setCreated] = useAuto((step) => step === 2);
  return (
    <div className="grid max-w-xs justify-items-center gap-3 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-demo/15 text-demo"><Folder size={19} /></span>
      <strong className="text-lg font-medium tracking-tight">{created ? "Your first project is ready." : "Nothing here just yet."}</strong>
      <p className="text-sm text-d-muted">Start a project to bring your next good idea to life.</p>
      <DButton onClick={() => setCreated(true)}>{created ? "Project created" : "Create a project"} <ArrowRight size={14} /></DButton>
    </div>
  );
}
