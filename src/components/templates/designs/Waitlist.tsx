import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { Serif } from "../shared/Serif";
import { overline } from "../shared/overline";
import { useAutoDemo } from "../shared/useAutoDemo";

export default function Waitlist() {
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
    <Frame ref={ref} {...handlers} className="relative flex min-h-[34rem] flex-col bg-[#17151c] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/25 blur-[100px]" />
      <header className="relative flex items-center justify-between px-5 py-5 @2xl:px-10">
        <a className="text-lg font-semibold tracking-tight">goodwork</a>
        <span className={cn(overline, "text-white/60")}>Private beta · 2025</span>
      </header>
      <section className="relative grid flex-1 place-items-center px-5 py-12 text-center">
        <div>
          <span className={cn(overline, "text-violet-300")}>Coming soon</span>
          <h2 className="mt-5 text-5xl font-medium leading-[1] tracking-[-0.045em] @2xl:text-7xl">Make more room for<br /><Serif className="text-violet-300">good work.</Serif></h2>
          <p className="mx-auto mt-5 max-w-md text-base text-white/55">A calmer place to plan, create, and share with the people who matter.</p>
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-2 @md:flex-row">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-label="Email address" className="h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm outline-none placeholder:text-white/60 focus:border-violet-300" />
            <button type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet-300 px-5 text-xs font-medium text-black transition hover:brightness-110">{submitted ? "You’re on the list" : "Join waitlist"} <ArrowRight size={14} /></button>
          </form>
          <small className="mt-4 block text-white/60">{submitted ? "We’ll be in touch soon." : "No noise. Just one thoughtful update at launch."}</small>
        </div>
      </section>
    </Frame>
  );
}
