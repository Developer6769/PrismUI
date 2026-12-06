import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { PillButton } from "../shared/PillButton";
import { SiteHeader } from "../shared/SiteHeader";
import { overline } from "../shared/overline";

const sidebar = ["Overview", "My projects", "Team updates", "Shared files"];
const metrics = [["In progress", "08", "Across 3 projects"], ["Completed", "24", "↑ 6 this week"], ["Team focus", "92%", "Looking good"]];
const projects = [["Spring launch", 72, "4 tasks left"], ["Website refresh", 48, "8 tasks left"], ["Brand system", 96, "Almost there"]] as const;

export default function Product() {
  const [active, setActive] = useState("Overview");
  const [invited, setInvited] = useState(false);
  return (
    <Frame className="bg-[#f3f1ec] text-zinc-900">
      <SiteHeader className="border-zinc-900/10" brand={<><span className="text-violet-600">◉</span> orbit</>} links={["Workspace", "Projects"]}
        action={<PillButton onClick={() => setInvited(true)} className="bg-zinc-900 text-white">{invited ? "You’re on the list" : "Invite team"} <ArrowUpRight size={13} /></PillButton>} />
      <section className="grid gap-6 p-5 @3xl:grid-cols-[13rem_1fr] @2xl:p-8">
        <aside className="flex flex-wrap gap-1 @3xl:flex-col">
          <strong className={cn(overline, "mb-2 hidden text-zinc-500 @3xl:block")}>Your workspace</strong>
          {sidebar.map((item) => <button key={item} onClick={() => setActive(item)} className={cn("rounded-lg px-3 py-2 text-left text-xs transition", active === item ? "bg-white font-medium shadow-sm" : "text-zinc-600 hover:bg-white/60")}>{item}</button>)}
          <small className="mt-3 hidden text-[10px] tracking-[.14em] text-zinc-500 @3xl:block">3 PROJECTS ACTIVE</small>
        </aside>
        <div>
          <header className="flex items-center justify-between"><span className={cn(overline, "text-zinc-500")}>Monday, May 12</span><button className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white">+ New project</button></header>
          <h2 className="mt-3 text-3xl font-medium tracking-tight @2xl:text-4xl">Good things are moving.</h2>
          <p className="mt-1 text-zinc-600">Here’s the shape of your team’s week.</p>
          <div className="mt-6 grid gap-3 @xl:grid-cols-3">
            {metrics.map(([label, value, note]) => <article key={label} className="rounded-xl bg-white p-4 shadow-sm"><span className={cn(overline, "text-zinc-500")}>{label}</span><strong className="mt-1 block text-3xl font-medium tracking-tight">{value}</strong><small className="text-zinc-500">{note}</small></article>)}
          </div>
          <div id="features" className="mt-3 grid gap-3 @xl:grid-cols-3">
            {projects.map(([name, progress, detail]) => (
              <article key={name} className="rounded-xl bg-white p-4 shadow-sm">
                <span className={cn(overline, "flex justify-between text-zinc-500")}>{name}<b className="text-zinc-900">{progress}%</b></span>
                <i className="mt-3 block h-1.5 rounded-full bg-zinc-200"><em className="block h-full rounded-full bg-violet-600" style={{ width: `${progress}%` }} /></i>
                <small className="mt-2 block text-zinc-500">{detail}</small>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Frame>
  );
}
