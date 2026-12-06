import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export function Eyebrow({ children, dot, className }: { children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-muted", className)}>
      {dot && <span className="size-1.5 rounded-full bg-accent" />}
      {children}
    </span>
  );
}
