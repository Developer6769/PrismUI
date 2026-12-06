import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { Serif } from "../shared/Serif";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const work = [["01", "Hinterland", "Identity & digital", "from-stone-400 to-stone-500"], ["02", "Still Life", "Art direction", "from-amber-700/60 to-stone-600"], ["03", "Common Form", "Objects & space", "from-stone-500 to-stone-700"]];

export default function Portfolio() {
  return (
    <Frame className="bg-[#ded7c8] text-stone-900">
      <SiteHeader className="border-stone-900/10" brand={<span className="font-serif text-xl">Mara Studio</span>} links={["Work", "About"]} action={<PillButton className="border border-stone-900/30">Get in touch</PillButton>} />
      <section className="px-5 pb-10 pt-14 @2xl:px-10 @2xl:pt-20">
        <span className={cn(overline, "text-stone-600")}>Independent design studio · Est. 2018</span>
        <h2 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.02] tracking-[-0.04em] @2xl:text-6xl">Objects, identities,<br />and spaces with <Serif className="text-amber-900">conviction.</Serif></h2>
      </section>
      <section id="work" className="grid gap-4 px-5 pb-16 @2xl:grid-cols-3 @2xl:px-10">
        {work.map(([num, title, type, tone]) => (
          <article key={title} className="group">
            <div className={cn("relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br transition duration-300 group-hover:-translate-y-1", tone)}>
              <span className="absolute left-3 top-3 font-mono text-xs text-white/80">{num}</span>
            </div>
            <h3 className="mt-3 text-lg font-medium">{title}</h3>
            <p className="text-stone-600">{type}</p>
          </article>
        ))}
      </section>
    </Frame>
  );
}
