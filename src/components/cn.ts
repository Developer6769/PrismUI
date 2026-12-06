export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Standard page gutter + max width. */
export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export function buttonClass(variant: ButtonVariant = "primary", extra?: string) {
  return cn(
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-medium transition duration-200 active:translate-y-px",
    variant === "primary" && "bg-accent text-accent-fg hover:brightness-110",
    variant === "secondary" && "border border-line bg-surface text-fg hover:border-muted-2 hover:bg-surface-2",
    variant === "ghost" && "text-muted hover:bg-surface-3 hover:text-fg",
    extra,
  );
}

export const surfaceCard = "rounded-xl border border-line bg-surface";
