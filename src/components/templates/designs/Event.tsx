import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const sessions = [["09:30", "A more human internet", "Mina Patel · Fieldwork"], ["11:00", "Making space for better ideas", "Jonas Berg · Common Ground"], ["14:15", "The things we build together", "Panel · Main stage"]];

export default function Event() {
  const [registered, setRegistered] = useState(false);
  return (
    <Frame className="bg-[#f0eee7] text-zinc-900">
      <SiteHeader className="border-zinc-900/10" brand={<>FIELDNOTES<span className="font-normal text-zinc-500"> / SUMMIT 2026</span></>} links={["Speakers", "Schedule"]}
        action={<PillButton onClick={() => setRegistered(true)} className="bg-orange-600 text-white">{registered ? "You’re registered" : "Get tickets"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid gap-6 p-5 @3xl:grid-cols-[1fr_1.4fr] @2xl:p-10">
        <aside className="flex flex-col rounded-2xl bg-orange-600 p-7 text-white">
          <span className={cn(overline, "text-white/70")}>September 18—19</span>
          <strong className="mt-4 text-4xl font-medium leading-none tracking-tight @2xl:text-5xl">Copenhagen<br />Denmark</strong>
          <i className="mb-6 mt-4 text-base not-italic text-white/80">Two days for the people shaping what comes next.</i>
          <button onClick={() => setRegistered(true)} className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-xs font-medium text-zinc-900">{registered ? "See you there" : "Save your seat"} <ArrowRight size={14} /></button>
          <small className="mt-3 text-center text-[10px] tracking-[.14em] text-white/70">EARLY BIRD · FROM €180</small>
        </aside>
        <section id="schedule" className="rounded-2xl border border-zinc-900/10 bg-white/50 p-6">
          <header className="mb-3 flex items-center justify-between"><span className={cn(overline, "text-zinc-500")}>On the program</span><strong className="text-xs font-medium">Thursday · September 18</strong></header>
          {sessions.map(([time, title, speaker]) => (
            <article key={time} className="flex items-center gap-4 border-t border-zinc-900/10 py-4">
              <time className="w-12 font-mono text-xs text-orange-700">{time}</time>
              <div className="flex-1"><strong className="block font-medium">{title}</strong><small className="text-zinc-500">{speaker}</small></div>
              <ArrowUpRight size={14} className="text-zinc-400" />
            </article>
          ))}
        </section>
      </section>
      <section id="speakers" className="border-t border-zinc-900/10 px-5 py-8 text-center @2xl:px-10">
        <span className={cn(overline, "text-zinc-500")}>People to think with</span>
        <strong className="mt-2 block text-lg font-medium">Mina Patel · Jonas Berg · Avery Cole · Sam Rivera</strong>
      </section>
    </Frame>
  );
}
