import { cn } from "../../utils/cn";

export const segment = (active: boolean) => cn("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition", active ? "bg-surface-3 text-fg" : "text-muted hover:text-fg");
