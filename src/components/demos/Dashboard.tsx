import { ArrowRight, Folder, MoreHorizontal } from "lucide-react";
import { cn } from "../cn";
import { DAvatar, DButton, DEyebrow } from "./kit";
import { highlight } from "./classes";
import { chartAreaPath, chartLinePath, progressValues, statData } from "./data";
import { useAuto, useDemo } from "./context";

export function StatsDemo() {
  const { step } = useDemo();
  return (
    <div className="grid w-full max-w-xl grid-cols-3 gap-2 @sm:gap-3">
      {statData.map(({ label, values, change }, index) => (
        <article key={label} className={cn("rounded-xl border border-d-line bg-d-bg p-3 transition @sm:p-4", highlight(step === index))}>
          <DEyebrow className="text-[9px] @sm:text-[10px]">{label}</DEyebrow>
          <strong key={step} className="mt-2 block animate-fade-up text-lg font-medium tracking-tight @sm:text-2xl">{values[step]}</strong>
          <small className="text-xs text-d-muted"><span className="text-emerald-400">{change.split(" ")[0]}</span> {change.split(" ").slice(1).join(" ")}</small>
        </article>
      ))}
    </div>
  );
}

export function ChartDemo() {
  const { step } = useDemo();
  return (
    <article className="w-full max-w-lg rounded-xl border border-d-line bg-d-bg p-5">
      <div className="flex items-start justify-between">
        <span><DEyebrow>Revenue over time</DEyebrow><strong key={step} className="mt-1 block animate-fade-up text-2xl font-medium tracking-tight">{["$23,410", "$24,680", "$26,120"][step]}</strong></span>
        <span key={step} className="animate-pop rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-400">↗ {["5.4%", "8.2%", "11.6%"][step]}</span>
      </div>
      <svg viewBox="0 0 480 150" preserveAspectRatio="none" role="img" aria-label="Revenue fluctuating over time" className="mt-4 h-32 w-full">
        <defs><linearGradient id="demo-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--demo-accent)" stopOpacity=".28" /><stop offset="1" stopColor="var(--demo-accent)" stopOpacity="0" /></linearGradient></defs>
        <path d={chartAreaPath} fill="url(#demo-chart-fill)" />
        <path d={chartLinePath} fill="none" stroke="var(--demo-accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-d-muted">{["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => <span key={month}>{month}</span>)}</div>
    </article>
  );
}

export function ActivityDemo() {
  const { step } = useDemo();
  const rows = [
    { initials: "AK", tone: "orange", title: "Avery added a comment", meta: "Homepage refresh · 8 min ago", dot: "bg-orange-400", on: step === 1 },
    { initials: "SL", tone: "blue", title: "New project created", meta: "Brand exploration · 2 hours ago", dot: "bg-demo", on: step === 2 },
    { initials: "JM", tone: "lilac", title: "Milestone completed", meta: "Design handoff · Yesterday", dot: "bg-emerald-400", on: step === 0 },
  ] as const;
  return (
    <ol className="grid w-full max-w-sm gap-1 rounded-xl border border-d-line bg-d-bg p-2">
      {rows.map((row) => (
        <li key={row.title} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition", row.on && "bg-d-soft")}>
          <DAvatar initials={row.initials} tone={row.tone} />
          <span className="flex-1"><strong className="block font-medium">{row.title}</strong><small className="text-xs text-d-muted">{row.meta}</small></span>
          <span className={cn("size-2 rounded-full", row.dot)} />
        </li>
      ))}
    </ol>
  );
}

export function TableDemo() {
  const { step } = useDemo();
  const rows = [["W", "Website refresh", "In progress", "2 min ago", "bg-emerald-500/10 text-emerald-400", "bg-orange-200 text-orange-900"], ["B", "Brand exploration", "In review", "Yesterday", "bg-demo/15 text-demo", "bg-violet-200 text-violet-900"]];
  return (
    <div className="w-full max-w-lg overflow-hidden rounded-xl border border-d-line bg-d-bg">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Projects and their current status</caption>
        <thead><tr className="border-b border-d-line text-[10px] uppercase tracking-[.14em] text-d-muted"><th scope="col" className="px-4 py-3 font-medium">Project</th><th scope="col" className="px-4 py-3 font-medium">Status</th><th scope="col" className="hidden px-4 py-3 font-medium @sm:table-cell">Updated</th><th scope="col" aria-label="Actions" /></tr></thead>
        <tbody>
          {rows.map(([icon, name, status, updated, badge, iconTone], index) => (
            <tr key={name} className={cn("border-b border-d-line last:border-0 transition", step === index + 1 && "bg-d-soft")}>
              <td className="px-4 py-3"><span className="flex items-center gap-3"><span className={cn("grid size-7 place-items-center rounded-md text-xs font-semibold", iconTone)}>{icon}</span>{name}</span></td>
              <td className="px-4 py-3"><span className={cn("rounded-full px-2.5 py-1 text-xs", badge)}>{status}</span></td>
              <td className="hidden px-4 py-3 text-d-muted @sm:table-cell">{updated}</td>
              <td className="px-3 text-d-muted"><MoreHorizontal size={15} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProgressDemo() {
  const { step } = useDemo();
  const bars = [["Product launch", progressValues[step]], ["Brand system", 92], ["Research", 43]] as const;
  return (
    <div className="grid w-full max-w-xs gap-4">
      {bars.map(([name, value]) => (
        <div key={name} className="grid gap-2 text-sm">
          <span className="flex justify-between"><strong className="font-medium">{name}</strong><small className="text-d-muted">{value}%</small></span>
          <i className="block h-2 overflow-hidden rounded-full bg-d-soft"><b className="block h-full rounded-full bg-demo transition-[width] duration-700" style={{ width: `${value}%` }} /></i>
        </div>
      ))}
    </div>
  );
}

export function TimelineDemo() {
  const [active] = useAuto((step) => step);
  const times = ["Monday, 10:24 AM", "Wednesday, 3:10 PM", "Friday, 11:00 AM"];
  return (
    <ol className="grid w-full max-w-xs gap-0">
      {["Brief approved", "Concepts shared", "Final review"].map((item, index) => (
        <li key={item} className="relative flex gap-4 pb-6 last:pb-0">
          {index < 2 && <i className={cn("absolute left-[7px] top-4 h-full w-px", index < active ? "bg-demo" : "bg-d-line")} />}
          <span className={cn("relative mt-1 size-4 shrink-0 rounded-full border-2 transition", index <= active ? "border-demo bg-demo" : "border-d-line bg-d-bg")} />
          <div className="text-sm"><strong className="block font-medium">{item}</strong><small className="text-xs text-d-muted">{index <= active ? times[index] : "Coming up next"}</small></div>
        </li>
      ))}
    </ol>
  );
}

export function KanbanDemo() {
  const { step } = useDemo();
  const columns = [["To do", "Outline project brief", "Review references"], ["In progress", "Build first concept"], ["Done", "Kickoff meeting"]];
  const dots = ["bg-violet-400", "bg-sky-400", "bg-emerald-400"];
  return (
    <div className="grid w-full max-w-xl grid-cols-3 gap-2 @sm:gap-3">
      {columns.map(([column, ...tasks], columnIndex) => (
        <section key={column} className={cn("rounded-xl border bg-d-soft/60 p-2.5 transition", step === columnIndex ? "border-demo/50" : "border-d-line")}>
          <span className="mb-2 flex items-center justify-between px-1 text-[10px] font-medium uppercase tracking-[.14em] text-d-muted">{column}<small className="rounded-full bg-d-bg px-1.5">{tasks.length}</small></span>
          <div className="grid gap-2">
            {tasks.map((task, index) => (
              <article key={task} className={cn("rounded-lg border border-d-line bg-d-bg p-2.5 text-xs transition", step === columnIndex && index === 0 && "ring-2 ring-demo/50")}>
                <i className={cn("mb-2 block h-1 w-6 rounded-full", dots[(columnIndex + index) % 3])} />{task}<small className="mt-1.5 block text-d-muted">{index ? "Today" : "Avery M."}</small>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function NotificationsDemo() {
  const [unread, setUnread] = useAuto((step) => step !== 2);
  const rows = [["AK", "orange", "Avery mentioned you", "In Website refresh · 8 min ago"], ["SL", "blue", "A review is ready", "Brand exploration · 2 hours ago"], ["JM", "lilac", "Milestone completed", "Design handoff · Yesterday"]] as const;
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-d-line bg-d-bg text-sm">
      <div className="flex items-center justify-between border-b border-d-line px-4 py-3"><strong className="font-medium">Notifications</strong><button onClick={() => setUnread(!unread)} className="text-xs text-demo">{unread ? "Mark all read" : "All caught up"}</button></div>
      {rows.map(([initials, tone, title, meta], index) => (
        <article key={title} className={cn("flex items-center gap-3 border-b border-d-line px-4 py-3 last:border-0", index === 0 && unread && "bg-demo/5")}>
          <DAvatar initials={initials} tone={tone} /><span className="flex-1"><strong className="block font-medium">{title}</strong><small className="text-xs text-d-muted">{meta}</small></span>
          {index === 0 && unread && <i className="size-2 rounded-full bg-demo" />}
        </article>
      ))}
    </div>
  );
}

export function EmptyStateDemo() {
  const [created, setCreated] = useAuto((step) => step === 2);
  return (
    <div className="grid max-w-xs justify-items-center gap-3 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-demo/15 text-demo"><Folder size={19} /></span>
      <strong className="text-lg font-medium tracking-tight">{created ? "Your first project is ready." : "Nothing here just yet."}</strong>
      <p className="text-sm text-d-muted">Start a project to bring your next good idea to life.</p>
      <DButton onClick={() => setCreated(true)}>{created ? "Project created" : "Create a project"} <ArrowRight size={14} /></DButton>
    </div>
  );
}
