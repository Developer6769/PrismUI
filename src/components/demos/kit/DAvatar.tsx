import { cn } from "../../../utils/cn";

const avatarTones = {
  lilac: "bg-violet-200 text-violet-900",
  orange: "bg-orange-200 text-orange-900",
  blue: "bg-sky-200 text-sky-900",
  more: "bg-d-soft text-d-muted",
} as const;

export function DAvatar({ initials, tone = "lilac", className }: { initials: string; tone?: keyof typeof avatarTones; className?: string }) {
  return <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border-2 border-d-bg text-[11px] font-semibold", avatarTones[tone], className)}>{initials}</span>;
}
