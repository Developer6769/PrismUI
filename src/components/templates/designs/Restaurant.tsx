import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const dishes = [["01", "Charred carrots", "Hazelnut · herbs · cultured cream", "$16"], ["02", "Roast chicken", "Lemon · garden greens · pan jus", "$29"], ["03", "Olive oil cake", "Stone fruit · crème fraîche", "$12"]];

export default function Restaurant() {
  const [requested, setRequested] = useState(false);
  const label = requested ? "Request received" : "Reserve a table";
  return (
    <Frame className="bg-[#f1eee5] text-stone-900">
      <SiteHeader className="border-stone-900/10" brand={<span className="font-serif text-xl tracking-wide">OLIVE <span className="text-lime-800">&amp;</span> OAK</span>} links={["Our menu", "Our story"]}
        action={<PillButton onClick={() => setRequested(true)} className="bg-lime-900 text-white">{label} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid gap-10 px-5 py-12 @3xl:grid-cols-2 @2xl:px-10 @2xl:py-16">
        <div>
          <span className={cn(overline, "text-lime-900")}>Seasonal cooking · Copenhagen</span>
          <h2 className="mt-4 font-serif text-6xl font-normal leading-[0.95] tracking-tight @2xl:text-8xl">From the<br />kitchen.</h2>
          <p className="mt-5 max-w-xs text-base text-stone-600">Ingredients from nearby. A little fire. Plenty of time.</p>
          <small className="mt-6 block text-[10px] tracking-[.14em] text-stone-600">DINNER TUES—SUN · 17:00—23:00</small>
        </div>
        <section id="menu" className="rounded-2xl border border-stone-900/10 bg-white/50 p-6">
          <header className={cn(overline, "mb-2 flex justify-between text-stone-600")}><span>Tonight’s menu</span><span>À la carte</span></header>
          {dishes.map(([number, dish, note, price]) => (
            <article key={number} className="flex items-center gap-4 border-t border-stone-900/10 py-4">
              <span className="font-mono text-xs text-lime-900">{number}</span>
              <div className="flex-1"><strong className="block font-medium">{dish}</strong><small className="text-stone-600">{note}</small></div>
              <b className="font-medium">{price}</b>
            </article>
          ))}
        </section>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-4 bg-lime-900 px-5 py-8 text-white @2xl:px-10">
        <div><span className={cn(overline, "text-white/75")}>A table is waiting</span><strong className="mt-1 block text-2xl font-medium tracking-tight">Make an evening of it.</strong></div>
        <button onClick={() => setRequested(true)} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-medium text-lime-950">{label} <ArrowRight size={14} /></button>
      </footer>
    </Frame>
  );
}
