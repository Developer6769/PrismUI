import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { templates } from "../../data/templates";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { ButtonLink } from "../../components/ui/ButtonLink";
import { container } from "../../classes/container";

export function TemplatesBanner() {
  return (
    <section className={container}>
      <div className="relative grid items-center gap-10 overflow-hidden rounded-2xl border border-line bg-surface p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
        <div aria-hidden="true" className="absolute -left-20 bottom-[-6rem] size-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <Eyebrow><Sparkles size={12} /> Less starting from zero</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">Your next great idea deserves a head start.</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">Browse complete starting points, remix the good bits, and get to the fun part sooner.</p>
          <ButtonLink to="/templates" className="mt-6">Find your starting point <ArrowRight size={15} /></ButtonLink>
        </div>
        <div className="relative rounded-xl border border-white/10 bg-[#17151a] p-6 text-[#f1edf2] shadow-xl">
          <div className="mb-5 flex items-center justify-between text-[11px] text-white/40"><span>northstar.studio</span><span className="flex gap-1"><i className="size-1.5 rounded-full bg-white/20" /><i className="size-1.5 rounded-full bg-white/20" /><i className="size-1.5 rounded-full bg-white/20" /></span></div>
          <span className="text-[10px] font-medium uppercase tracking-[.14em] text-white/45">Not another workspace</span>
          <p className="mt-3 text-3xl font-medium leading-tight tracking-tight">Work, with<br /><em className="font-serif font-normal text-[#c2aac2]">a little more</em> room.</p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#c9becd]">Discover the difference <ArrowUpRight size={12} /></span>
          <div className="mt-5 flex items-center gap-1.5 text-[11px] text-white/40"><i className="size-4 rounded-full bg-[#a78bfa]" /><i className="size-4 rounded-full bg-[#e7ddff]" /><i className="size-4 rounded-full bg-[#d3bb90]" /><i className="size-4 rounded-full bg-[#5eead4]" /><span className="ml-2">+ design system</span></div>
        </div>
        <span className="relative text-sm text-muted lg:col-span-2">01 — {String(templates.length).padStart(2, "0")} <small className="ml-2 text-xs uppercase tracking-[.14em] text-muted-2">Starter templates</small></span>
      </div>
    </section>
  );
}
