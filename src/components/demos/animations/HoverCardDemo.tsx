import { ArrowUpRight } from "lucide-react";
import { DEyebrow } from "../kit/DEyebrow";

export function HoverCardDemo() {
  return (
    <article className="group w-full max-w-xs cursor-pointer rounded-2xl border border-d-line bg-d-bg p-6 transition duration-300 hover:-translate-y-1 hover:border-demo/50 hover:shadow-xl hover:shadow-demo/10">
      <DEyebrow>A little inspiration</DEyebrow>
      <h3 className="mt-5 text-2xl font-medium leading-tight tracking-tight">Make room for<br />the unexpected.</h3>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-demo transition-all group-hover:gap-3">Explore the collection <ArrowUpRight size={14} /></span>
    </article>
  );
}
