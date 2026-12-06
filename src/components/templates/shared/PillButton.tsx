import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn";

export function PillButton({ className, ...props }: ComponentProps<"button">) {
  return <button type="button" className={cn("inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition hover:opacity-90", className)} {...props} />;
}
