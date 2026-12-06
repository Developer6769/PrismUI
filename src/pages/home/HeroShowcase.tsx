import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, WandSparkles } from "lucide-react";
import { components } from "../../data/components";

export function HeroShowcase() {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.97, x: 8 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.16 }}
    >
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_60%_40%,rgb(167_139_250/0.18),transparent_65%)]" />
      <div className="mb-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
        <span className="inline-flex items-center gap-2"><i className="size-1.5 rounded-full bg-emerald-400" /> Component spotlight</span>
        <span>Hero · Editorial</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111114] text-[#f1edf2] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
          <div className="flex gap-1.5"><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /></div>
          <span className="flex-1 text-center font-mono text-[11px] text-white/60">your-next-idea.com</span>
          <ArrowUpRight size={13} className="text-white/60" />
        </div>
        <div className="relative flex min-h-80 flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span className="font-serif text-lg text-white">common<em className="text-[#c4b0f5]">ground</em></span>
            <div className="flex items-center gap-4"><span className="hidden sm:inline">Our approach</span><span className="hidden sm:inline">Journal</span><span className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1 text-white">Let’s talk <ArrowUpRight size={11} /></span></div>
          </div>
          <div className="my-8">
            <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.14em] text-white/50"><i className="size-1.5 rounded-full bg-amber-300" /> Good ideas, grown together</span>
            <h2 className="mt-3 text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl">Make room<br />for <em className="font-serif font-normal text-[#c4b0f5]">what’s next.</em></h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">A little more space for the work that moves all of us forward.</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e7ddff] px-4 py-2 text-xs font-medium text-[#1a1720]">Discover our studio <ArrowRight size={13} /></span>
          </div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[.14em] text-white/60">
            <span>Independent by nature</span>
            <span className="inline-flex items-center gap-1">Scroll to explore <ArrowDownRight size={12} /></span>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-xl shadow-black/30 sm:right-[-1rem]">
        <span className="grid size-8 place-items-center rounded-lg bg-tint text-accent"><WandSparkles size={15} /></span>
        <span className="text-sm"><strong className="block font-medium text-fg">Hero — Editorial</strong><small className="text-xs text-muted">One of {components.length} carefully crafted pieces</small></span>
      </div>
    </motion.div>
  );
}
