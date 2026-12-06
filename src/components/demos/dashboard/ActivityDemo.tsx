import { cn } from "../../../utils/cn";
import { DAvatar } from "../kit/DAvatar";
import { useDemo } from "../context/useDemo";

export function ActivityDemo() {
  const { step } = useDemo();
  const rows = [
    { initials: "AK", tone: "orange", title: "Avery added a comment", meta: "Homepage refresh · 8 min ago", dot: "bg-orange-400", on: step === 1 },
    { initials: "SL", tone: "blue", title: "New project created", meta: "Brand exploration · 2 hours ago", dot: "bg-demo", on: step === 2 },
    { initials: "JM", tone: "lilac", title: "Milestone completed", meta: "Design handoff · Yesterday", dot: "bg-emerald-400", on: step === 0 },
  ] as const;
  return (
    <ol className="grid w-full max-w-sm gap-1 rounded-xl border border-d-line bg-d-bg p-2">
      {rows.map((row) => (
        <li key={row.title} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition", row.on && "bg-d-soft")}>
          <DAvatar initials={row.initials} tone={row.tone} />
          <span className="flex-1"><strong className="block font-medium">{row.title}</strong><small className="text-xs text-d-muted">{row.meta}</small></span>
          <span className={cn("size-2 rounded-full", row.dot)} />
        </li>
      ))}
    </ol>
  );
}
