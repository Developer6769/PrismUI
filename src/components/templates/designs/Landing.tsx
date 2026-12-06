import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";
import { Serif } from "../shared/Serif";

const principles = [["01", "Stay curious", "A good question can change everything."], ["02", "Make with care", "Details are how the feeling gets through."], ["03", "Leave it better", "Good work should keep doing good."]];

export default function Landing() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Frame className="bg-[#e6e1d5] text-zinc-900">
      <SiteHeader className="border-zinc-900/15" brand={<>northstar<span className="text-orange-700">.</span></>} links={["Approach", "Stories", "Journal"]}
        action={<PillButton onClick={() => setSubmitted(true)} className="border border-zinc-900/30">{submitted ? "We’ll be in touch" : "Let’s talk"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="px-5 py-16 @2xl:px-10 @2xl:py-24">
        <span className={cn(overline, "text-zinc-600")}>Independent digital studio · Est. 2019</span>
        <h2 className="mt-5 text-5xl font-medium leading-[1] tracking-[-0.045em] @2xl:text-7xl">Ideas that<br />find their <Serif className="text-orange-800">people.</Serif></h2>
        <p className="mt-6 max-w-md text-base leading-7 text-zinc-700">We make thoughtful things for a world that needs more of them. Strategy, design, and the good kind of details.</p>
        <a href="#approach" className="mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-medium text-[#e6e1d5]">Explore our work <ArrowRight size={14} /></a>
      </section>
      <section id="approach" className="border-t border-zinc-900/15 px-5 py-14 @2xl:px-10">
        <span className={cn(overline, "text-zinc-600")}>Good work, well made.</span>
        <h3 className="mt-4 text-3xl font-medium leading-tight tracking-tight @2xl:text-4xl">Room for the ideas<br />that move us <Serif className="text-orange-800">forward.</Serif></h3>
        <div className="mt-8 grid gap-4 @2xl:grid-cols-3">
          {principles.map(([num, title, copy]) => (
            <article key={num} className="rounded-xl border border-zinc-900/15 p-5">
              <span className="font-mono text-xs text-orange-800">{num}</span><b className="mt-3 block text-lg font-medium">{title}</b><p className="mt-1 text-zinc-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <footer id="stories" className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-900/15 px-5 py-8 @2xl:px-10">
        <span className={cn(overline, "text-zinc-600")}>Have something good in mind?</span>
        <a href="mailto:hello@northstar.studio" className="text-lg font-medium">Tell us about it ↗</a>
      </footer>
    </Frame>
  );
}
