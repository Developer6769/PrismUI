import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";

export function Serif({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn("font-serif font-normal italic", className)}>{children}</em>;
}
