import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const filters = [["All objects", "12"], ["Tableware", "04"], ["Textiles", "03"], ["Paper goods", "05"]];
const products = [["Stoneware Cup", "$38", "bg-stone-300"], ["Linen Throw", "$84", "bg-amber-200"], ["Field Notes", "$16", "bg-stone-400/70"], ["Sunday Bowl", "$42", "bg-orange-200"]];

export default function Commerce() {
  const [filter, setFilter] = useState("All objects");
  const [bag, setBag] = useState(0);
  return (
    <Frame className="bg-[#f3f0e8] text-stone-900">
      <SiteHeader className="border-stone-900/10" brand={<span className="font-serif text-xl">fieldstore</span>} links={["Shop", "Journal"]}
        action={<button onClick={() => setBag(bag + 1)} className="rounded-full border border-stone-900/25 px-3 py-1.5 text-xs">Bag <span className="ml-1 rounded-full bg-stone-900 px-1.5 text-[10px] text-white">{bag}</span></button>} />
      <section className="flex items-end justify-between gap-4 px-5 py-10 @2xl:px-10">
        <div>
          <span className={cn(overline, "text-stone-500")}>The everyday collection · 2025</span>
          <h2 className="mt-3 text-3xl font-medium tracking-tight @2xl:text-5xl">Objects for daily rituals.</h2>
          <p className="mt-2 text-stone-600">Useful things, chosen to last.</p>
        </div>
        <span className="hidden items-center gap-1 rounded-lg border border-stone-900/15 px-3 py-2 text-xs @lg:inline-flex">Sort: Featured <ChevronDown size={13} /></span>
      </section>
      <section id="shop" className="grid gap-6 px-5 pb-14 @3xl:grid-cols-[11rem_1fr] @2xl:px-10">
        <aside className="flex flex-wrap gap-2 @3xl:flex-col @3xl:gap-1">
          <span className={cn(overline, "mb-1 hidden text-stone-500 @3xl:block")}>Shop by</span>
          {filters.map(([name, count]) => (
            <button key={name} onClick={() => setFilter(name)} className={cn("flex items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-left text-xs transition", filter === name ? "bg-stone-900 text-white" : "hover:bg-stone-900/5")}>{name}<small className="opacity-60">{count}</small></button>
          ))}
        </aside>
        <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-4">
          {products.map(([name, price, tone], index) => (
            <article key={name}>
              <div className={cn("relative aspect-square rounded-xl", tone)}>{index < 2 && <span className="absolute left-2.5 top-2.5 rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold tracking-wider">NEW</span>}</div>
              <h3 className="mt-2.5 font-medium">{name}</h3><p className="text-stone-600">{price}</p>
            </article>
          ))}
        </div>
      </section>
    </Frame>
  );
}
