import { cn } from "../../utils/cn";

/** Briefly lifts an element while autoplay is pointing at it. */
export const highlight = (on: boolean) => cn(on && "ring-2 ring-demo/60 ring-offset-2 ring-offset-d-bg");

export const field = "h-10 w-full rounded-demo border border-d-line bg-d-bg px-3 text-sm text-d-fg outline-none transition placeholder:text-d-muted/70 focus:border-demo";
export const panel = "w-full max-w-sm rounded-xl border border-d-line bg-d-bg p-5";
export const helper = "text-xs text-d-muted";
export const iconButton = "grid size-8 place-items-center rounded-lg border border-d-line text-d-muted transition hover:bg-d-soft hover:text-d-fg";
