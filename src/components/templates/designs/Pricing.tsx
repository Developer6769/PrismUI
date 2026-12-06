import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { Serif } from "../shared/Serif";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const plans = [
  { name: "Starter", description: "A good place to begin.", monthly: "$0", yearly: "$0", perks: ["Up to 3 projects", "A little breathing room", "The essentials, covered"] },
  { name: "Studio", description: "Room to do your best work.", monthly: "$24", yearly: "$19", perks: ["Unlimited projects", "Your team, together", "Thoughtful support"] },
  { name: "Collective", description: "For the work that moves.", monthly: "$60", yearly: "$49", perks: ["Everything in Studio", "Growing team controls", "A real human, anytime"] },
];
const faqs = ["Can I change my plan later?", "What happens after my trial?", "Can I cancel at any time?"];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <Frame className="bg-[#f0ede6] text-zinc-900">
      <SiteHeader className="border-zinc-900/10" brand={<>common<span className="font-serif font-normal italic text-emerald-800">ground</span></>} links={["Plans", "FAQ", "About"]}
        action={<PillButton onClick={() => setSubmitted(true)} className="bg-zinc-900 text-white">{submitted ? "Welcome aboard!" : "Get started"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="px-5 pb-10 pt-14 text-center @2xl:pt-20">
        <span className={cn(overline, "text-zinc-600")}>Made for small teams</span>
        <h2 className="mt-4 text-5xl font-medium leading-none tracking-[-0.045em] @2xl:text-6xl">Simple plans.<br />Serious <Serif className="text-emerald-800">momentum.</Serif></h2>
        <p className="mx-auto mt-5 max-w-md text-base text-zinc-600">Everything you need to do your best work, without the complicated bits.</p>
        <div className="mt-7 inline-flex rounded-full border border-zinc-900/15 p-1 text-xs">
          <button onClick={() => setYearly(false)} className={cn("rounded-full px-4 py-1.5", !yearly && "bg-zinc-900 text-white")}>Monthly</button>
          <button onClick={() => setYearly(true)} className={cn("rounded-full px-4 py-1.5", yearly && "bg-zinc-900 text-white")}>Yearly <span className="ml-1 text-emerald-800">Save 20%</span></button>
        </div>
      </section>
      <section id="plans" className="mx-auto grid max-w-4xl gap-4 px-5 pb-14 @3xl:grid-cols-3 @2xl:px-10">
        {plans.map((plan, index) => (
          <article key={plan.name} className={cn("relative rounded-2xl border p-6", index === 1 ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-900/15 bg-white/50")}>
            <span className={cn(overline, "opacity-60")}>{plan.name}</span>
            {index === 1 && <span className="absolute right-4 top-4 rounded-full bg-emerald-400 px-2 py-0.5 text-[9px] font-semibold tracking-wider text-emerald-950">A GOOD FIT</span>}
            <p className="mt-3 opacity-70">{plan.description}</p>
            <strong className="mt-4 block text-4xl font-medium tracking-tight">{yearly ? plan.yearly : plan.monthly}<small className="text-xs font-normal opacity-60"> / seat / month</small></strong>
            <button onClick={() => setSubmitted(true)} className={cn("mt-5 flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-medium", index === 1 ? "bg-white text-zinc-900" : "border border-zinc-900/20")}>
              {submitted ? "You’re on the list" : index === 0 ? "Start for free" : "Try it for 14 days"} <ArrowRight size={13} />
            </button>
            <ul className="mt-5 space-y-2 text-xs">{plan.perks.map((perk) => <li key={perk} className="flex items-center gap-2"><Check size={13} className="text-emerald-500" /> {perk}</li>)}</ul>
          </article>
        ))}
      </section>
      <section id="faq" className="mx-auto max-w-2xl px-5 pb-14">
        <span className={cn(overline, "text-zinc-600")}>Good questions, honest answers</span>
        <h3 className="mb-4 mt-2 text-2xl font-medium tracking-tight">A few things you might be wondering.</h3>
        {faqs.map((question, index) => (
          <button key={question} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-start justify-between gap-4 border-t border-zinc-900/10 py-4 text-left">
            <span className="font-medium">{question}{openFaq === index && <small className="mt-1 block font-normal text-zinc-600">Absolutely. Change or cancel your plan whenever you need to.</small>}</span>
            <ChevronDown size={15} className={cn("mt-1 transition", openFaq === index && "rotate-180")} />
          </button>
        ))}
      </section>
    </Frame>
  );
}
