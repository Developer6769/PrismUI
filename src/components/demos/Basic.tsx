import { ArrowRight, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { cn } from "../cn";
import { DAvatar, DButton, DEyebrow } from "./kit";
import { field, helper, highlight, iconButton, panel } from "./classes";
import { useAuto, useDemo } from "./context";

function Menu({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <details className="group relative">
      <summary aria-label={label} className={cn(iconButton, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}><MoreHorizontal size={16} /></summary>
      <div className="absolute right-0 top-10 z-10 grid min-w-40 gap-0.5 rounded-xl border border-d-line bg-d-bg p-1.5 text-sm shadow-xl">{children}</div>
    </details>
  );
}
const menuItem = "rounded-lg px-3 py-2 text-left text-d-fg transition hover:bg-d-soft";

export function ButtonDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  const [open, setOpen] = useAuto((step) => step % 2 === 1);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <DButton onClick={() => setDone(!done)}>{done ? "You're all set" : "Get started"}<ArrowUpRight size={15} /></DButton>
      <DButton kind="secondary" onClick={() => setOpen(!open)}>{open ? "Components ready" : "Explore components"} <ArrowRight size={15} /></DButton>
      <Menu label="More actions"><button className={menuItem}>Copy link</button><button className={menuItem}>Add to workspace</button></Menu>
    </div>
  );
}

export function BadgeDemo() {
  const { step } = useDemo();
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400"><i className="size-1.5 rounded-full bg-emerald-400" />All systems operational</span>
      <span className={cn("rounded-full border border-demo/30 bg-demo/10 px-3 py-1.5 text-xs text-demo transition", highlight(step === 1))}>New release</span>
      <span className="rounded-full border border-d-line bg-d-soft px-3 py-1.5 text-xs text-d-muted">Draft</span>
    </div>
  );
}

export function AvatarDemo() {
  const { step } = useDemo();
  return (
    <div className="flex -space-x-2.5" aria-label="Project members">
      <DAvatar initials="JM" tone="lilac" className={cn("size-11 text-sm", highlight(step === 1))} />
      <DAvatar initials="AK" tone="orange" className={cn("size-11 text-sm", highlight(step === 2))} />
      <DAvatar initials="SL" tone="blue" className={cn("size-11 text-sm", highlight(step === 0))} />
      <DAvatar initials="+3" tone="more" className="size-11 text-sm" />
    </div>
  );
}

export function CardDemo() {
  const [opened, setOpened] = useAuto((step) => step % 2 === 1);
  return (
    <article className={panel}>
      <div className="flex items-center justify-between"><DEyebrow>Your workspace</DEyebrow><Menu label="More workspace actions"><button className={menuItem}>Duplicate workspace</button><button className={menuItem}>Share workspace</button></Menu></div>
      <h3 className="mt-5 text-xl font-medium tracking-tight">Make room for good work.</h3>
      <p className={cn(helper, "mt-2 text-sm")}>Everything your team needs, in one thoughtful place.</p>
      <button onClick={() => setOpened(!opened)} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-demo">{opened ? "Workspace opened" : "Explore workspace"} <ArrowRight size={14} /></button>
    </article>
  );
}

export function DividerDemo() {
  return <div className="flex w-full max-w-xs items-center gap-4"><DEyebrow>Personal details</DEyebrow><i className="h-px flex-1 bg-d-line" /></div>;
}

export function SelectDemo() {
  const options = ["Northstar Studio", "Common Ground", "Fieldwork Studio"];
  const [workspace, setWorkspace] = useAuto((step) => options[step]);
  return (
    <label className="grid w-full max-w-xs gap-2 text-sm"><span className="text-d-muted">Workspace</span>
      <select value={workspace} onChange={(event) => setWorkspace(event.target.value)} className={cn(field, "appearance-none bg-[length:12px] pr-8")}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

