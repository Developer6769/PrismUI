import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { Serif } from "../shared/Serif";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";
import { useAutoDemo } from "../shared/useAutoDemo";

const rituals = [["01", "Start where you are"], ["02", "Keep it gentle"], ["03", "Notice the difference"]];

export default function MobileApp() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { ref, handlers } = useAutoDemo((step, { typeText }) => {
    if (step === 0) {
      setSubmitted(false); setEmail("");
      return;
    }
    setSubmitted(false);
    if (step === 1) typeText("alex@example.com", setEmail);
    else setSubmitted(true);
  });
  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <Frame ref={ref} {...handlers} className="bg-[#171823] text-white">
      <SiteHeader className="border-white/10" brand="◒ small hours" links={["Our approach", "The app"]}
        action={<PillButton onClick={() => setSubmitted(true)} className="bg-violet-200 text-zinc-900">{submitted ? "You’re on the list" : "Get the app"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid items-center gap-10 px-5 py-14 @3xl:grid-cols-[1.2fr_1fr] @2xl:px-10">
        <div>
          <span className={cn(overline, "text-violet-300")}>A little space for you</span>
          <h2 className="mt-4 text-5xl font-medium leading-[1] tracking-[-0.045em] @2xl:text-7xl">Find your<br /><Serif className="text-violet-300">own rhythm.</Serif></h2>
          <p className="mt-5 max-w-md text-base text-white/55">Gentle routines for a fuller, calmer day. Start small and make the space your own.</p>
          <form onSubmit={submit} className="mt-7 flex max-w-md flex-col gap-2 @md:flex-row">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" className="h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm outline-none placeholder:text-white/30 focus:border-violet-300" />
            <button type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet-200 px-5 text-xs font-medium text-zinc-900">{submitted ? "You’re on the list" : "Get early access"} <ArrowRight size={14} /></button>
          </form>
          <small className="mt-3 block text-white/40">{submitted ? "We’ll let you know when Small Hours is ready." : "A soft start, with no pressure to keep up."}</small>
        </div>
        <aside id="app" className="mx-auto w-full max-w-[17rem] rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#2a2740] to-[#1b1a2b] p-5 shadow-2xl">
          <div className="flex justify-between text-[11px] text-white/60"><span>9:41</span><i className="not-italic">•••</i></div>
          <small className={cn(overline, "mt-6 block text-white/40")}>Monday · A fresh start</small>
          <strong className="mt-2 block text-2xl font-medium leading-tight tracking-tight">Take today<br />one breath<br />at a time.</strong>
          <span className={cn(overline, "mt-5 flex justify-between text-white/50")}>How are you feeling? <b className="text-violet-300">✳</b></span>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/10 p-3 text-xs"><i className="grid size-6 place-items-center rounded-full bg-violet-300 not-italic text-black">✓</i><span className="flex-1">Step outside<small className="block text-white/45">5 minutes is enough</small></span><ArrowRight size={13} /></div>
          <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/5 p-3 text-xs"><i className="grid size-6 place-items-center rounded-full border border-white/30 not-italic">○</i><span>Make a little room<small className="block text-white/45">Clear one small surface</small></span></div>
        </aside>
      </section>
      <section id="rituals" className="border-t border-white/10 px-5 py-12 @2xl:px-10">
        <span className={cn(overline, "text-white/40")}>Built for real life</span>
        <strong className="mb-6 mt-2 block text-2xl font-medium tracking-tight">Small rituals. More room to be.</strong>
        <div className="grid gap-3 @xl:grid-cols-3">{rituals.map(([n, t]) => <article key={n} className="rounded-xl border border-white/10 p-4"><b className="font-mono text-xs text-violet-300">{n}</b><span className="mt-2 block">{t}</span></article>)}</div>
      </section>
    </Frame>
  );
}
