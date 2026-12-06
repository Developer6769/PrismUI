import { useState } from "react";
import { ArrowRight, ArrowUpRight, Heart } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const filters = [["Location", "Any neighborhood"], ["Home type", "All homes"], ["Price range", "$300k — $900k"]];
const homes = [["The Willow House", "North Shore", "$685,000", "from-emerald-200 to-stone-300"], ["Light over the water", "Harbor Point", "$540,000", "from-sky-200 to-stone-300"], ["A little room to grow", "Old Town", "$790,000", "from-amber-200 to-stone-300"]];

export default function RealEstate() {
  const [saved, setSaved] = useState<string[]>([]);
  const [contacted, setContacted] = useState(false);
  return (
    <Frame className="bg-[#f2efe8] text-[#2c302d]">
      <SiteHeader className="border-[#2c302d]/10" brand={<span className="text-xs tracking-[.16em]">STILLWATER <span className="text-teal-700">HOMES</span></span>} links={["Find a home", "Our approach"]}
        action={<PillButton onClick={() => setContacted(true)} className="bg-teal-800 text-white">{contacted ? "We’ll be in touch" : "Talk with an advisor"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="px-5 py-12 @2xl:px-10 @2xl:py-16">
        <span className={cn(overline, "text-teal-700")}>Your next chapter starts here</span>
        <h2 className="mt-4 text-5xl font-medium leading-none tracking-[-0.045em] @2xl:text-7xl">Find a place to land.</h2>
        <div className="mt-8 grid gap-2 rounded-2xl bg-white p-3 shadow-lg shadow-[#2c302d]/10 @2xl:grid-cols-[1fr_1fr_1fr_auto]">
          {filters.map(([label, value]) => <label key={label} className="rounded-xl px-4 py-2 transition hover:bg-[#2c302d]/5"><span className={cn(overline, "block text-[#2c302d]/50")}>{label}</span><strong className="font-medium">{value}</strong></label>)}
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-xs font-medium text-white">Search homes <ArrowRight size={14} /></button>
        </div>
      </section>
      <section id="homes" className="px-5 pb-14 @2xl:px-10">
        <header className="mb-5 flex items-end justify-between"><div><span className={cn(overline, "text-[#2c302d]/50")}>Curated for you</span><h3 className="mt-1 text-2xl font-medium tracking-tight">Homes with room to grow</h3></div><span className="hidden items-center gap-1 text-xs @md:inline-flex">Map view <ArrowUpRight size={13} /></span></header>
        <div className="grid gap-4 @2xl:grid-cols-3">
          {homes.map(([title, area, price, tone], index) => (
            <article key={title}>
              <div className={cn("relative aspect-[4/3] rounded-xl bg-gradient-to-br", tone)}>
                <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-[9px] font-semibold tracking-wider">{index === 0 ? "FEATURED" : "NEW LISTING"}</span>
                <button aria-label="Save home" aria-pressed={saved.includes(title)} onClick={() => setSaved(saved.includes(title) ? saved.filter((item) => item !== title) : [...saved, title])} className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/90"><Heart size={14} className={cn(saved.includes(title) && "fill-rose-500 text-rose-500")} /></button>
              </div>
              <strong className="mt-3 block font-medium">{title}</strong>
              <small className="text-[#2c302d]/60">{area} · {index + 2} bed · {index + 1} bath</small>
              <b className="mt-1 block font-medium">{price}</b>
            </article>
          ))}
        </div>
      </section>
    </Frame>
  );
}
