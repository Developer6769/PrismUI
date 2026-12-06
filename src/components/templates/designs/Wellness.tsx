import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const classes = [["MON", "9:30", "Slow flow", "Mina", "All levels"], ["WED", "18:00", "Restore", "Jo", "All levels"], ["SAT", "10:00", "Open practice", "Sam", "Drop in"]];

export default function Wellness() {
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <Frame className="bg-[#f3f0f3] text-[#342f3b]">
      <SiteHeader className="border-[#342f3b]/10" brand={<span className="text-xs tracking-[.16em]">STILL <span className="text-fuchsia-700">WELLNESS</span></span>} links={["Classes", "Our teachers"]}
        action={<PillButton onClick={() => setBooked(booked ?? "MON")} className="bg-[#4a3f57] text-white">{booked ? "See you soon" : "Book a class"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid gap-8 px-5 py-12 @3xl:grid-cols-[1fr_1.2fr] @2xl:px-10 @2xl:py-16">
        <div>
          <span className={cn(overline, "text-fuchsia-700")}>Move at your own pace</span>
          <h2 className="mt-4 text-5xl font-medium leading-[1] tracking-[-0.045em] @2xl:text-6xl">A week to feel better.</h2>
          <p className="mt-4 text-base text-[#342f3b]/75">Choose a class that meets you where you are.</p>
          <div className="mt-6 inline-flex items-center gap-4 rounded-full border border-[#342f3b]/15 px-2 py-1 text-xs"><button className="grid size-7 place-items-center rounded-full hover:bg-[#342f3b]/5">←</button><strong className="font-medium">May 19 — 25</strong><button className="grid size-7 place-items-center rounded-full hover:bg-[#342f3b]/5">→</button></div>
        </div>
        <div id="classes" className="space-y-3">
          {classes.map(([day, time, name, teacher, level]) => (
            <article key={day} className={cn("flex items-center gap-4 rounded-2xl border p-4 transition", booked === day ? "border-[#4a3f57] bg-white" : "border-[#342f3b]/10 bg-white/50")}>
              <span className="w-14 text-xs font-semibold tracking-wider">{day}<small className="block font-normal text-[#342f3b]/75">{time}</small></span>
              <div className="flex-1"><strong className="block font-medium">{name}</strong><small className="text-[#342f3b]/75">{teacher} · {level}</small></div>
              <button aria-pressed={booked === day} onClick={() => setBooked(day)} className={cn("rounded-full px-4 py-1.5 text-xs font-medium", booked === day ? "bg-[#4a3f57] text-white" : "border border-[#342f3b]/20")}>{booked === day ? "Booked" : "Book"}</button>
            </article>
          ))}
        </div>
      </section>
      <footer id="teachers" className="border-t border-[#342f3b]/10 px-5 py-10 text-center @2xl:px-10">
        <span className={cn(overline, "text-[#342f3b]/75")}>Meet your teachers</span>
        <strong className="mt-1 block text-2xl font-medium tracking-tight">Mina · Jo · Sam</strong>
        <p className="mt-1 text-[#342f3b]/75">Patient guides for every body and every beginning.</p>
      </footer>
    </Frame>
  );
}
