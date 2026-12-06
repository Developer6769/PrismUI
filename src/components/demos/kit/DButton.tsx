import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn";
import { useDemo } from "../context/useDemo";

type ButtonKind = "primary" | "secondary" | "danger";

export function DButton({ kind = "primary", small, className, ...props }: ComponentProps<"button"> & { kind?: ButtonKind; small?: boolean }) {
  const { variation } = useDemo();
  const primary = variation === "Outline"
    ? "border border-demo bg-transparent text-demo hover:bg-demo/10"
    : variation === "Soft"
      ? "bg-demo/15 text-demo hover:bg-demo/25"
      : "bg-demo text-[#17141f] hover:brightness-110";
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition active:translate-y-px",
        variation === "Soft" ? "rounded-full" : "rounded-demo",
        small ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm",
        kind === "primary" && primary,
        kind === "secondary" && "border border-d-line bg-d-bg text-d-fg hover:bg-d-soft",
        kind === "danger" && "bg-red-600 text-white hover:bg-red-500",
        className,
      )}
      {...props}
    />
  );
}
