import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";

export function DEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.16em] text-d-muted", className)}>{children}</span>;
}
