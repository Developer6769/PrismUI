import { useState } from "react";
import { ArrowUpRight, Bell, Check, ChevronRight, Folder, LayoutDashboard, Menu, Settings, X } from "lucide-react";
import { cn } from "../cn";
import { DButton, DEyebrow } from "./kit";
import { highlight } from "./classes";
import { useAuto, useDemo } from "./context";

export function NavbarDemo() {
  const [active, setActive] = useAuto((step) => step);
  const [open, setOpen] = useState(false);
  const [talk, setTalk] = useState(false);
  const cta = (extra?: string) => <DButton small className={extra} onClick={() => setTalk(!talk)}>{talk ? "Talk soon" : "Let’s talk"} <ArrowUpRight size={13} /></DButton>;
  return (
    <nav aria-label="Primary navigation" className="relative flex w-full max-w-xl items-center justify-between gap-4 rounded-xl border border-d-line bg-d-bg px-4 py-2.5 text-sm">
      <a href="/" onClick={(event) => event.preventDefault()} className="font-serif text-lg">Prism<span className="text-demo">®</span></a>
      <div id="demo-navbar-links" className={cn(
        "flex-col gap-1 rounded-xl border border-d-line bg-d-bg p-2 shadow-xl @min-[360px]:static @min-[360px]:flex @min-[360px]:flex-row @min-[360px]:items-center @min-[360px]:gap-1 @min-[360px]:border-0 @min-[360px]:bg-transparent @min-[360px]:p-0 @min-[360px]:shadow-none",
        open ? "absolute inset-x-0 top-[calc(100%+6px)] z-10 flex" : "hidden",
      )}>
        {["Work", "About", "Journal"].map((item, index) => (
          <a key={item} href={`/${item.toLowerCase()}`} aria-current={active === index ? "page" : undefined}
            onClick={(event) => { event.preventDefault(); setActive(index); setOpen(false); }}
            className={cn("rounded-lg px-3 py-1.5 transition", active === index ? "bg-d-soft text-d-fg" : "text-d-muted hover:text-d-fg")}>{item}</a>
        ))}
        {cta("mt-1 @min-[360px]:hidden")}
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden @min-[360px]:block">{cta()}</span>
        <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="demo-navbar-links" onClick={() => setOpen(!open)} className="grid size-8 place-items-center rounded-lg border border-d-line @min-[360px]:hidden">{open ? <X size={15} /> : <Menu size={15} />}</button>
      </div>
    </nav>
  );
}

export function SidebarDemo() {
  const [active, setActive] = useAuto((step) => step);
  const items = [["Overview", LayoutDashboard], ["Projects", Folder], ["Notifications", Bell], ["Settings", Settings]] as const;
  return (
    <div className="grid w-full max-w-56 gap-1 rounded-xl border border-d-line bg-d-bg p-3 text-sm">
      <a className="mb-2 flex items-center gap-2 px-2 font-semibold"><span className="grid size-6 place-items-center rounded-md bg-demo text-xs text-[#17141f]">P</span> Prism</a>
      {items.map(([label, Icon], index) => (
        <button key={label} onClick={() => setActive(index)} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-left transition", active === index ? "bg-demo/15 text-demo" : "text-d-muted hover:bg-d-soft hover:text-d-fg")}>
          <Icon size={15} />{label}{label === "Projects" && <span className="ml-auto rounded-full bg-d-soft px-1.5 text-[10px]">8</span>}
        </button>
      ))}
    </div>
  );
}

export function BreadcrumbDemo() {
  const { step } = useDemo();
  const crumb = (label: string, on: boolean) => <a className={cn("rounded-md px-1 transition", on ? "text-d-fg" : "text-d-muted", highlight(on))}>{label}</a>;
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      {crumb("Workspace", step === 1)}<ChevronRight size={14} className="text-d-muted" />{crumb("Projects", step === 2)}<ChevronRight size={14} className="text-d-muted" /><strong className="font-medium">Website refresh</strong>
    </nav>
  );
}

export function TabsDemo() {
  const [active, setActive] = useAuto((step) => step);
  return (
    <div className="w-full max-w-sm">
      <div role="tablist" className="flex gap-1 border-b border-d-line">
        {["Overview", "Activity", "Settings"].map((item, index) => (
          <button key={item} role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={cn("-mb-px flex items-center gap-2 border-b-2 px-3 py-2 text-sm transition", active === index ? "border-demo text-d-fg" : "border-transparent text-d-muted hover:text-d-fg")}>
            {item}{item === "Activity" && <span className="rounded-full bg-demo/15 px-1.5 text-[10px] text-demo">4</span>}
          </button>
        ))}
      </div>
      <div key={active} className="animate-fade-up pt-5">
        <DEyebrow>{["Your overview", "Latest activity", "Preferences"][active]}</DEyebrow>
        <p className="mt-2 text-sm">{["Everything is in its right place.", "Avery made a few updates just now.", "Make this space feel like yours."][active]}</p>
      </div>
    </div>
  );
}

export function PaginationDemo() {
  const [active, setActive] = useAuto((step) => step);
  const page = (current: boolean) => cn("grid size-9 place-items-center rounded-lg border text-sm transition", current ? "border-demo bg-demo text-[#17141f]" : "border-d-line text-d-muted hover:bg-d-soft hover:text-d-fg");
  return (
    <nav aria-label="Pagination" className="flex items-center gap-1.5">
      <button onClick={() => setActive(Math.max(active - 1, 0))} aria-label="Previous page" className={page(false)}>←</button>
      {[1, 2, 3].map((number, index) => <button key={number} onClick={() => setActive(index)} aria-current={active === index ? "page" : undefined} className={page(active === index)}>{number}</button>)}
      <span className="px-1 text-d-muted">…</span>
      <button onClick={() => setActive(4)} className={page(active === 4)}>8</button>
      <button onClick={() => setActive(Math.min(active + 1, 4))} aria-label="Next page" className={page(false)}>→</button>
    </nav>
  );
}

export function StepperDemo() {
  const [active, setActive] = useAuto((step) => step);
  const steps = ["Details", "Review", "Finish"];
  return (
    <ol className="flex w-full max-w-sm items-center">
      {steps.map((item, index) => (
        <li key={item} onClick={() => setActive(index)} className="flex flex-1 cursor-pointer items-center last:flex-none">
          <span className="flex flex-col items-center gap-2 text-xs">
            <span className={cn("grid size-8 place-items-center rounded-full border text-xs font-medium transition", index <= active ? "border-demo bg-demo text-[#17141f]" : "border-d-line text-d-muted")}>{index < active ? <Check size={13} /> : index + 1}</span>
            <strong className={cn("font-medium", index <= active ? "text-d-fg" : "text-d-muted")}>{item}</strong>
          </span>
          {index < steps.length - 1 && <i className={cn("mx-2 mb-6 h-px flex-1 transition", index < active ? "bg-demo" : "bg-d-line")} />}
        </li>
      ))}
    </ol>
  );
}

export function BottomNavDemo() {
  const [active, setActive] = useAuto((step) => step);
  const items = [["Overview", LayoutDashboard], ["Projects", Folder], ["Updates", Bell], ["Settings", Settings]] as const;
  return (
    <nav className="grid w-full max-w-xs grid-cols-4 rounded-2xl border border-d-line bg-d-bg p-1.5">
      {items.map(([label, Icon], index) => (
        <button key={label} onClick={() => setActive(index)} className={cn("grid justify-items-center gap-1 rounded-xl py-2 text-[10px] transition", active === index ? "bg-demo/15 text-demo" : "text-d-muted hover:text-d-fg")}><Icon size={16} />{label}</button>
      ))}
    </nav>
  );
}
