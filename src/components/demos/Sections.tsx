import { useState } from "react";
import { ArrowRight, Check, LayoutDashboard, ShieldCheck, UsersRound } from "lucide-react";
import { cn } from "../cn";
import { DAvatar, DButton, DEyebrow, LiveDot } from "./kit";
import { field, highlight } from "./classes";
import { testimonials } from "./data";
import { Disclosure } from "./Overlays";
import { useAuto, useDemo } from "./context";

export function HeroDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <div className="grid max-w-md justify-items-center gap-4 text-center">
      <DEyebrow><LiveDot /> A better way to work</DEyebrow>
      <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.04em] @sm:text-5xl">Make good work<br /><em className="font-serif font-normal text-demo">feel effortless.</em></h2>
      <p className="text-sm text-d-muted">A thoughtful workspace for people building what’s next.</p>
      <DButton onClick={() => setDone(!done)}>{done ? "You're all set" : "Find your flow"}</DButton>
    </div>
  );
}

export function PricingDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <article className="w-full max-w-xs rounded-2xl border border-d-line bg-d-bg p-6">
      <DEyebrow>Studio</DEyebrow>
      <p className="mt-3 text-4xl font-medium tracking-tight">$24 <small className="text-xs font-normal text-d-muted">/ seat / month</small></p>
      <p className="mt-2 text-sm text-d-muted">Room to do your best work, together.</p>
      <DButton className="mt-5 w-full" onClick={() => setDone(!done)}>{done ? "You’re on the list" : "Start your free trial"}</DButton>
      <ul className="mt-5 grid gap-2 text-sm">{["Unlimited projects", "Shared team library", "Thoughtful support"].map((item) => <li key={item} className="flex items-center gap-2"><Check size={14} className="text-demo" /> {item}</li>)}</ul>
    </article>
  );
}

export function TestimonialDemo() {
  const { step } = useDemo();
  const item = testimonials[step];
  const tone = item.avatar.replace("avatar-", "") as "lilac" | "orange" | "blue";
  return (
    <figure className="w-full max-w-sm rounded-2xl border border-d-line bg-d-bg p-6">
      <span className="font-serif text-5xl leading-none text-demo">“</span>
      <blockquote key={step} className="mt-1 animate-fade-up font-serif text-xl leading-7">{item.quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 text-sm"><DAvatar initials={item.initials} tone={tone} /><span key={step} className="animate-fade-up"><strong className="block font-medium">{item.name}</strong><small className="text-xs text-d-muted">{item.title}</small></span></figcaption>
    </figure>
  );
}

export function FeaturesDemo() {
  const { step } = useDemo();
  const items = [
    { number: "01", icon: <LayoutDashboard size={15} />, title: "Less busywork", copy: "Give important work more room to breathe.", tag: "Made for focus" },
    { number: "02", icon: <UsersRound size={15} />, title: "Better together", copy: "Bring people into the same conversation.", tag: "Built for teams" },
    { number: "03", icon: <ShieldCheck size={15} />, title: "Made to last", copy: "A reliable foundation that grows with you.", tag: "Ready to grow" },
  ];
  return (
    <div className="grid w-full max-w-2xl grid-cols-3 gap-2 @sm:gap-3">
      {items.map((item, index) => (
        <article key={item.number} className={cn("rounded-xl border border-d-line bg-d-bg p-3 transition @sm:p-4", highlight(step === index))}>
          <div className="flex items-center justify-between"><span className="grid size-8 place-items-center rounded-lg bg-demo/15 text-demo">{item.icon}</span><span className="font-mono text-[10px] text-d-muted">{item.number} / 03</span></div>
          <h3 className="mt-3 text-xs font-medium @sm:mt-4 @sm:text-base">{item.title}</h3>
          <p className="mt-1 text-[10px] leading-4 text-d-muted @sm:text-xs @sm:leading-5">{item.copy}</p>
          <span className="mt-3 flex items-center gap-1.5 text-[8px] font-medium uppercase tracking-wider text-demo @sm:mt-4 @sm:text-[10px]"><i className="size-1 rounded-full bg-demo" />{item.tag}</span>
        </article>
      ))}
    </div>
  );
}

export function FooterDemo() {
  const [active, setActive] = useAuto((step) => step);
  return (
    <footer className="grid w-full max-w-xl gap-5 rounded-xl border border-d-line bg-d-bg p-5 @sm:grid-cols-[1fr_auto] @sm:items-start">
      <div><a className="font-serif text-xl">Prism<span className="text-demo">®</span></a><p className="mt-1 text-sm text-d-muted">Good work deserves a good home.</p></div>
      <nav className="flex gap-1">{["About", "Privacy", "Contact"].map((item, index) => <button key={item} onClick={() => setActive(index)} className={cn("rounded-lg px-3 py-1.5 text-sm transition", active === index ? "bg-d-soft text-d-fg" : "text-d-muted hover:text-d-fg")}>{item}</button>)}</nav>
      <DEyebrow className="@sm:col-span-2">© 2025 Prism Studio</DEyebrow>
    </footer>
  );
}

export function LogosDemo() {
  const { step } = useDemo();
  return (
    <div className="flex max-w-lg flex-wrap items-center justify-center gap-x-8 gap-y-4">
      {["NORTHSTAR", "Common", "APERTURE", "Fieldwork", "MONO"].map((name, index) => (
        <span key={name} className={cn("text-lg tracking-wide text-d-muted transition", (index === 1 || index === 3) && "font-serif italic", step === index % 3 && "text-d-fg")}>{name}</span>
      ))}
    </div>
  );
}

export function FaqDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <DEyebrow>Good to know</DEyebrow>
      <h3 className="text-xl font-medium tracking-tight">A few things you might be wondering.</h3>
      <Disclosure items={[["How do I get started?", "Choose a component, preview it, and adapt the code."], ["Can I use these in my project?", "Yes. Copy the code and tailor it to your needs."]]} />
    </div>
  );
}

export function NewsletterDemo() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <form className="grid w-full max-w-sm gap-3 rounded-2xl border border-d-line bg-d-bg p-5" onSubmit={(event) => { event.preventDefault(); setDone(true); }}>
      <DEyebrow>A note now and then</DEyebrow>
      <strong className="text-xl font-medium tracking-tight">{done ? "You're on the list." : "Good ideas, delivered gently."}</strong>
      <p className="text-sm text-d-muted">Occasional updates, always worth opening.</p>
      <div className="flex gap-2">
        <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" aria-label="Email address" className={field} />
        <button type="submit" aria-label="Subscribe" className="grid size-10 shrink-0 place-items-center rounded-demo bg-demo text-[#17141f]">{done ? <Check size={14} /> : <ArrowRight size={14} />}</button>
      </div>
    </form>
  );
}
