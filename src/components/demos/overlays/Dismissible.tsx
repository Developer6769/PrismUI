import { Bell } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DButton } from "../kit/DButton";
import { useAuto } from "../context/useAuto";

export function Dismissible({ icon, title, note, restore, tone }: { icon: React.ReactNode; title: string; note: string; restore: string; tone: string }) {
  const [shown, setShown] = useAuto((step) => step !== 1);
  if (!shown) return <DButton kind="secondary" onClick={() => setShown(true)}>{restore} <Bell size={14} /></DButton>;
  return (
    <div className="flex w-full max-w-sm animate-pop items-center gap-3 rounded-xl border border-d-line bg-d-bg p-3 shadow-xl">
      <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", tone)}>{icon}</span>
      <span className="flex-1 text-sm"><strong className="block font-medium">{title}</strong><small className="text-xs text-d-muted">{note}</small></span>
      <button onClick={() => setShown(false)} aria-label={`Dismiss ${restore.toLowerCase().replace("show ", "")}`} className="px-1 text-lg leading-none text-d-muted hover:text-d-fg">×</button>
    </div>
  );
}
