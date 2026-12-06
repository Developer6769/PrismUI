import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

/** Large display heading with an italic serif second line. */
export function DisplayHeading({ children, accent, className }: { children: ReactNode; accent?: ReactNode; className?: string }) {
  return (
    <h1 className={cn("text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1] tracking-[-0.045em] text-fg", className)}>
      {children}
      {accent && (
        <>
          <br />
          <span className="font-serif font-normal italic tracking-[-0.03em] text-accent-soft">{accent}</span>
        </>
      )}
    </h1>
  );
}
