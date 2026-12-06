import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { Serif } from "../shared/Serif";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const lessons = ["Start with a question", "Make a small version", "Share and refine", "Build your practice"];

export default function Course() {
  const [enrolled, setEnrolled] = useState(false);
  const [current, setCurrent] = useState(0);
  return (
    <Frame className="bg-[#eeeaf2] text-zinc-900">
      <SiteHeader className="border-violet-900/10" brand={<span className="text-xs tracking-[.16em]">COMMON SCHOOL</span>} links={["Curriculum", "Instructor"]}
        action={<PillButton onClick={() => setEnrolled(true)} className="bg-violet-700 text-white">{enrolled ? "You’re enrolled" : "Enroll now"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid gap-6 p-5 @3xl:grid-cols-[15rem_1fr] @2xl:p-10">
        <aside className="rounded-2xl border border-violet-900/10 bg-white/60 p-4">
          <span className={cn(overline, "text-zinc-500")}>Course contents</span>
          <strong className="mb-3 mt-1 block text-lg font-medium">Creative work</strong>
          {lessons.map((lesson, index) => (
            <button key={lesson} onClick={() => setCurrent(index)} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs transition", current === index ? "bg-violet-700 text-white" : "hover:bg-violet-900/5")}>
              <i className="font-mono not-italic opacity-60">0{index + 1}</i>{lesson}
            </button>
          ))}
          <small className="mt-4 flex justify-between text-[10px] tracking-[.14em] text-zinc-500">YOUR PROGRESS <b>{current + 1} OF 6</b></small>
          <div className="mt-2 h-1 rounded-full bg-violet-900/10"><i className="block h-full rounded-full bg-violet-700 transition-all" style={{ width: `${((current + 1) / 6) * 100}%` }} /></div>
        </aside>
        <article id="curriculum">
          <span className={cn(overline, "text-violet-700")}>Lesson 0{current + 1} · 12 min</span>
          <h2 className="mt-3 text-4xl font-medium leading-[1.02] tracking-[-0.04em] @2xl:text-6xl">Make your next<br />big idea <Serif className="text-violet-700">happen.</Serif></h2>
          <p className="mt-4 max-w-md text-base text-zinc-600">A practical course for moving from a spark to something real, one good step at a time.</p>
          <div className="mt-6 grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-violet-800 to-zinc-900 text-white">
            <div className="text-center"><button aria-label="Play lesson" className="mx-auto grid size-14 place-items-center rounded-full bg-white/15 text-xl backdrop-blur transition hover:bg-white/25">▶</button><span className="mt-3 block text-[10px] tracking-[.16em] text-white/60">COMMON SCHOOL · THE PRACTICE OF CREATIVE WORK</span></div>
          </div>
          <footer className="mt-5 flex justify-between text-xs">
            <button onClick={() => setCurrent(Math.max(0, current - 1))} className="rounded-lg border border-violet-900/20 px-4 py-2">← Previous lesson</button>
            <button onClick={() => setCurrent(Math.min(lessons.length - 1, current + 1))} className="rounded-lg bg-violet-700 px-4 py-2 text-white">Mark complete →</button>
          </footer>
        </article>
      </section>
    </Frame>
  );
}
