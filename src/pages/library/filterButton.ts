import { cn } from "../../utils/cn";

export const filterButton = (active: boolean) => cn(
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition",
  active ? "bg-tint font-medium text-accent" : "text-muted hover:bg-surface-3 hover:text-fg",
);
