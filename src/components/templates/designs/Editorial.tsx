import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { Serif } from "../shared/Serif";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const picks = ["The shape of a good room", "Five things worth keeping", "A letter from Lisbon"];

export default function Editorial() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <Frame className="bg-[#eeeae1] text-stone-900">
      <SiteHeader className="border-stone-900/15" brand={<span className="font-serif text-2xl">The Sunday Edit</span>} links={["Stories", "Culture"]}
        action={<PillButton onClick={() => setSubscribed(true)} className="bg-stone-900 text-white">{subscribed ? "You’re subscribed" : "Subscribe"}</PillButton>} />
      <section id="stories" className="grid gap-10 px-5 py-14 @3xl:grid-cols-[1.6fr_1fr] @2xl:px-10 @2xl:py-20">
        <article>
          <span className={cn(overline, "text-rose-800")}>Places · Issue 18</span>
          <h2 className="mt-4 font-serif text-5xl font-normal leading-[1.02] tracking-tight @2xl:text-7xl">A slower weekend<br /><Serif className="text-rose-800">by the water.</Serif></h2>
          <p className="mt-6 max-w-md text-base leading-7 text-stone-600">Notes on a coastal town, good company, and learning to leave room in the itinerary.</p>
          <a className="mt-6 inline-flex items-center gap-2 border-b border-stone-900 pb-0.5 text-xs font-medium">Read the story <ArrowRight size={14} /></a>
        </article>
        <aside className="border-stone-900/15 @3xl:border-l @3xl:pl-8">
          <span className={cn(overline, "text-stone-600")}>From the editors</span>
          {picks.map((title, index) => (
            <a key={title} className="flex items-center gap-3 border-b border-stone-900/10 py-4 first:mt-3">
              <i className="font-mono text-xs not-italic text-rose-800">0{index + 1}</i><strong className="flex-1 font-medium">{title}</strong><ArrowUpRight size={13} />
            </a>
          ))}
        </aside>
      </section>
    </Frame>
  );
}
