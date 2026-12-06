import { useState } from "react";
import { ArrowRight, ChevronDown, ChevronRight, LayoutDashboard, MoreHorizontal, Settings } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { overline } from "../shared/overline";

const nav = [["Overview", LayoutDashboard], ["Projects", MoreHorizontal], ["Settings", Settings]] as const;
const metrics = [["Total revenue", "$48,294", "+12.8%"], ["Active projects", "24", "+4 this month"], ["Team members", "08", "+2 new"]];
const activity = [["AK", "Avery added a comment", "Homepage refresh · 8m ago"], ["SL", "New project created", "Brand exploration · 2h ago"], ["JM", "Milestone completed", "Design handoff · Yesterday"]];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const line = "M0 119 C54 109 66 73 113 92 S160 98 201 70 S250 88 294 45 S353 65 392 39 S442 53 500 12";

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  return (
    <Frame className="grid min-h-[34rem] bg-[#0d0d10] text-[#eeeaf1] @3xl:grid-cols-[13rem_1fr]">
      <aside className="hidden flex-col gap-1 border-r border-white/10 p-4 @3xl:flex">
        <a className="mb-5 flex items-center gap-2 font-semibold"><span className="grid size-6 place-items-center rounded-md bg-violet-300 text-xs text-black">P.</span> Prism</a>
        <span className={cn(overline, "mb-1 text-white/35")}>Workspace</span>
        {nav.map(([label, Icon]) => (
          <button key={label} onClick={() => setActive(label)} className={cn("flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition", active === label ? "bg-white/10 text-white" : "text-white/55 hover:text-white")}>
            <Icon size={14} />{label}
          </button>
        ))}
        <div className="mt-auto flex items-center gap-2.5 border-t border-white/10 pt-4 text-xs">
          <i className="grid size-7 place-items-center rounded-full bg-violet-300/20 not-italic text-violet-200">JM</i>
          <span className="flex-1">Jordan Miller<small className="block text-white/40">Studio plan</small></span><ChevronDown size={13} />
        </div>
      </aside>
      <div>
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs text-white/50 @2xl:px-8">
          <span className="inline-flex items-center gap-1.5">Workspace <ChevronRight size={12} /> <strong className="font-medium text-white">{active}</strong></span>
          <button aria-label="Notifications" className="text-base">◌</button>
        </header>
        <div className="p-5 @2xl:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={cn(overline, "text-white/40")}>Tuesday, May 21, 2025</span>
              <h2 className="mt-2 text-2xl font-medium tracking-tight @2xl:text-3xl">Good morning, Jordan <span className="text-violet-300">✳</span></h2>
              <p className="mt-1 text-white/50">Here’s what’s happening across your studio.</p>
            </div>
            <button className="rounded-lg bg-violet-300 px-3.5 py-2 text-xs font-medium text-black">+ New project</button>
          </div>
          <div className="mt-6 grid gap-3 @xl:grid-cols-3">
            {metrics.map(([label, value, change]) => (
              <article key={label} className="rounded-xl border border-white/10 bg-white/[.03] p-4">
                <span className={cn(overline, "text-white/40")}>{label}</span>
                <strong className="mt-2 block text-2xl font-medium tracking-tight">{value}</strong>
                <small className="text-emerald-300">↗ {change}</small>
              </article>
            ))}
          </div>
          <div className="mt-3 grid gap-3 @3xl:grid-cols-[1.5fr_1fr]">
            <article className="rounded-xl border border-white/10 bg-white/[.03] p-4">
              <div className="flex items-center justify-between text-xs"><span><b className="font-medium">Revenue</b> <small className="ml-1 text-white/40">Last 6 months</small></span><span className="text-white/50">This year ⌄</span></div>
              <strong className="mt-3 block text-xl font-medium">$24,680 <small className="text-xs text-emerald-300">↗ 8.2%</small></strong>
              <svg viewBox="0 0 500 145" preserveAspectRatio="none" aria-label="Revenue trend" className="mt-3 h-32 w-full">
                <defs><linearGradient id="dash-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ad95dd" stopOpacity=".25" /><stop offset="1" stopColor="#ad95dd" stopOpacity="0" /></linearGradient></defs>
                <path d={`${line} L500 145 L0 145Z`} fill="url(#dash-area)" />
                <path d={line} fill="none" stroke="#ad95dd" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="mt-2 flex justify-between text-[10px] text-white/35">{months.map((month) => <span key={month}>{month}</span>)}</div>
            </article>
            <article className="rounded-xl border border-white/10 bg-white/[.03] p-4">
              <div className="mb-3 flex items-center justify-between text-xs"><b className="font-medium">Recent activity</b><span className="inline-flex items-center gap-1 text-white/50">View all <ArrowRight size={12} /></span></div>
              {activity.map(([initials, title, meta]) => (
                <div key={title} className="flex items-center gap-3 border-t border-white/10 py-3 text-xs first:border-0">
                  <i className="grid size-7 place-items-center rounded-full bg-white/10 not-italic text-[10px]">{initials}</i>
                  <span className="flex-1">{title}<small className="block text-white/40">{meta}</small></span>
                  <span className="size-1.5 rounded-full bg-violet-300" />
                </div>
              ))}
            </article>
          </div>
        </div>
      </div>
    </Frame>
  );
}
