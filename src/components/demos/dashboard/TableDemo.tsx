import { MoreHorizontal } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useDemo } from "../context/useDemo";

export function TableDemo() {
  const { step } = useDemo();
  const rows = [["W", "Website refresh", "In progress", "2 min ago", "bg-emerald-500/10 text-emerald-400", "bg-orange-200 text-orange-900"], ["B", "Brand exploration", "In review", "Yesterday", "bg-demo/15 text-demo", "bg-violet-200 text-violet-900"]];
  return (
    <div className="w-full max-w-lg overflow-hidden rounded-xl border border-d-line bg-d-bg">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Projects and their current status</caption>
        <thead><tr className="border-b border-d-line text-[10px] uppercase tracking-[.14em] text-d-muted"><th scope="col" className="px-4 py-3 font-medium">Project</th><th scope="col" className="px-4 py-3 font-medium">Status</th><th scope="col" className="hidden px-4 py-3 font-medium @sm:table-cell">Updated</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {rows.map(([icon, name, status, updated, badge, iconTone], index) => (
            <tr key={name} className={cn("border-b border-d-line last:border-0 transition", step === index + 1 && "bg-d-soft")}>
              <td className="px-4 py-3"><span className="flex items-center gap-3"><span className={cn("grid size-7 place-items-center rounded-md text-xs font-semibold", iconTone)}>{icon}</span>{name}</span></td>
              <td className="px-4 py-3"><span className={cn("rounded-full px-2.5 py-1 text-xs", badge)}>{status}</span></td>
              <td className="hidden px-4 py-3 text-d-muted @sm:table-cell">{updated}</td>
              <td className="px-3 text-d-muted"><MoreHorizontal size={15} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
