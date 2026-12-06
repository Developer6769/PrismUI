import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { Serif } from "../shared/Serif";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const amounts = ["$25", "$50", "$100"];
const impact = [["18", "Neighborhood projects"], ["240", "Local volunteers"], ["6", "Communities supported"]];

export default function Nonprofit() {
  const [amount, setAmount] = useState("$50");
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <Frame className="bg-[#f4f2e9] text-[#26352c]">
      <SiteHeader className="border-[#26352c]/10" brand={<span className="text-xs tracking-[.16em]">GOOD GROUND <span className="text-[#4a6341]">FUND</span></span>} links={["Our work", "Stories"]}
        action={<PillButton onClick={() => setSubmitted(true)} className="bg-[#2f4a3a] text-white">{submitted ? "Thank you" : "Give today"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid items-center gap-8 px-5 py-12 @3xl:grid-cols-[1.2fr_1fr] @2xl:px-10 @2xl:py-16">
        <div>
          <span className={cn(overline, "text-[#4a6341]")}>Growing change, together</span>
          <h2 className="mt-4 text-5xl font-medium leading-[1] tracking-[-0.045em] @2xl:text-7xl">Small gifts.<br /><Serif className="text-[#4a6341]">Lasting roots.</Serif></h2>
          <p className="mt-5 max-w-md text-base text-[#26352c]/70">We back the neighbors building a brighter future, one block at a time.</p>
          <a href="#impact" className="mt-6 inline-flex items-center gap-2 border-b border-[#26352c] pb-0.5 text-xs font-medium">See what we’re growing <ArrowRight size={14} /></a>
        </div>
        <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-lg shadow-[#26352c]/10">
          <span className={cn(overline, "text-[#4a6341]")}>Make a difference</span>
          <strong className="mt-2 block text-2xl font-medium tracking-tight">{submitted ? "Your kindness takes root." : "Choose your gift"}</strong>
          <p className="mt-1 text-[#26352c]/75">Every contribution helps local ideas grow.</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {amounts.map((value) => <button key={value} type="button" aria-pressed={amount === value} onClick={() => setAmount(value)} className={cn("h-11 rounded-lg border text-sm font-medium transition", amount === value ? "border-[#2f4a3a] bg-[#2f4a3a] text-white" : "border-[#26352c]/15 hover:border-[#2f4a3a]")}>{value}</button>)}
          </div>
          <button type="submit" className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2f4a3a] text-xs font-medium text-white">{submitted ? "Gift selected" : `Give ${amount} today`} <ArrowRight size={14} /></button>
          <small className="mt-3 block text-center text-[11px] text-[#26352c]/75">Secure giving · Every amount matters</small>
        </form>
      </section>
      <section id="impact" className="grid gap-3 border-t border-[#26352c]/10 px-5 py-10 @3xl:grid-cols-[1.4fr_1fr_1fr_1fr] @2xl:px-10">
        <div>
          <span className={cn(overline, "text-[#26352c]/75")}>Our impact this year</span>
          <strong className="mt-1 block text-4xl font-medium tracking-tight">$84,260</strong>
          <small className="text-[#26352c]/75">72% of our community goal</small>
          <i className="mt-3 block h-1.5 rounded-full bg-[#26352c]/10"><b className="block h-full w-[72%] rounded-full bg-[#4a6341]" /></i>
        </div>
        {impact.map(([value, label]) => <article key={value} className="@3xl:border-l @3xl:border-[#26352c]/10 @3xl:pl-5"><strong className="block text-3xl font-medium tracking-tight">{value}</strong><span className="text-[#26352c]/75">{label}</span></article>)}
      </section>
    </Frame>
  );
}
