import { ArrowUpRight } from "lucide-react";
import { DEyebrow } from "./kit";

export function HoverCardDemo() {
  return (
    <article className="group w-full max-w-xs cursor-pointer rounded-2xl border border-d-line bg-d-bg p-6 transition duration-300 hover:-translate-y-1 hover:border-demo/50 hover:shadow-xl hover:shadow-demo/10">
      <DEyebrow>A little inspiration</DEyebrow>
      <h3 className="mt-5 text-2xl font-medium leading-tight tracking-tight">Make room for<br />the unexpected.</h3>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-demo transition-all group-hover:gap-3">Explore the collection <ArrowUpRight size={14} /></span>
    </article>
  );
}

export function LoadingDemo() {
  return (
    <div className="grid justify-items-center gap-4 text-sm text-d-muted" role="status">
      <span className="size-8 animate-spin-slow rounded-full border-2 border-d-line border-t-demo" />
      <span>Finding your next idea…</span>
      <span className="relative block h-1 w-40 overflow-hidden rounded-full bg-d-soft"><i className="absolute inset-y-0 left-0 block w-2/5 animate-loading-bar rounded-full bg-demo" /></span>
    </div>
  );
}

export function GradientDemo() {
  return (
    <div className="relative grid aspect-[4/3] w-full max-w-xs content-between overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--demo-accent),#1b1530_70%,#0d0a1a)] p-6 text-white">
      <span className="text-[10px] font-medium uppercase tracking-[.16em] text-white/70">Color study 01</span>
      <strong className="text-4xl font-medium leading-none tracking-[-0.04em]">Quiet<br />confidence.</strong>
      <span className="text-[10px] tracking-[.16em] text-white/60">IRIS · 04 / 08</span>
    </div>
  );
}

export function BackgroundDemo() {
  return (
    <div className="relative grid min-h-52 w-full max-w-sm place-items-center overflow-hidden rounded-2xl border border-d-line bg-d-bg p-8 text-center">
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-demo/30 blur-3xl" />
      <div className="relative grid gap-3"><DEyebrow className="justify-self-center">A moment of calm</DEyebrow><strong className="text-2xl font-medium leading-tight tracking-tight">Take a breath.<br />Then make something.</strong><span className="text-sm text-d-muted">A little space to think clearly.</span></div>
    </div>
  );
}

export function SkeletonDemo() {
  const bar = "block h-3 animate-shimmer rounded-full bg-[linear-gradient(110deg,var(--d-soft)_28%,var(--d-line)_42%,var(--d-soft)_56%)] bg-[length:220%_100%]";
  return (
    <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-d-line bg-d-bg p-4" aria-busy="true" aria-label="Loading content">
      <span className={`${bar} size-12 shrink-0 rounded-full`} />
      <div className="grid flex-1 gap-2.5"><i className={`${bar} w-3/4`} /><i className={bar} /><i className={`${bar} w-1/2`} /></div>
    </div>
  );
}

export function MarqueeDemo() {
  const items = ["MAKE SOMETHING GOOD", "✳", "KEEP IT THOUGHTFUL", "✳"];
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-d-line bg-d-bg py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 whitespace-nowrap text-sm font-medium tracking-[.14em]">
        {[...items, ...items, ...items, ...items].map((item, index) => <span key={index} className={item === "✳" ? "text-demo" : ""}>{item}</span>)}
      </div>
    </div>
  );
}
