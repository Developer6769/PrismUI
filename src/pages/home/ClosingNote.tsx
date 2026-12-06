import { ArrowUpRight } from "lucide-react";
import { container } from "../../classes/container";

export function ClosingNote() {
  return (
    <section className={`${container} flex flex-col gap-2 py-12 text-xs font-medium uppercase tracking-[.14em] text-muted-2 sm:flex-row sm:justify-between`}>
      <span>Good work starts somewhere.</span>
      <span className="inline-flex items-center gap-1">We think here is a pretty good place. <ArrowUpRight size={13} /></span>
    </section>
  );
}
