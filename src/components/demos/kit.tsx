import type { ComponentProps, ReactNode } from "react";
import { cn } from "../cn";
import { useDemo } from "./context";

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
        kind === "danger" && "bg-red-500 text-white hover:bg-red-400",
        className,
      )}
      {...props}
    />
  );
}

export function DEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.16em] text-d-muted", className)}>{children}</span>;
}

export function LiveDot() {
  return <span className="size-1.5 rounded-full bg-emerald-400" />;
}

const avatarTones = {
  lilac: "bg-violet-200 text-violet-900",
  orange: "bg-orange-200 text-orange-900",
  blue: "bg-sky-200 text-sky-900",
  more: "bg-d-soft text-d-muted",
} as const;

export function DAvatar({ initials, tone = "lilac", className }: { initials: string; tone?: keyof typeof avatarTones; className?: string }) {
  return <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border-2 border-d-bg text-[11px] font-semibold", avatarTones[tone], className)}>{initials}</span>;
}
