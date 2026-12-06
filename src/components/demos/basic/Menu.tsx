import { MoreHorizontal } from "lucide-react";
import { cn } from "../../../utils/cn";
import { iconButton } from "../classes";

export function Menu({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <details className="group relative">
      <summary aria-label={label} className={cn(iconButton, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}><MoreHorizontal size={16} /></summary>
      <div className="absolute right-0 top-10 z-10 grid min-w-40 gap-0.5 rounded-xl border border-d-line bg-d-bg p-1.5 text-sm shadow-xl">{children}</div>
    </details>
  );
}
