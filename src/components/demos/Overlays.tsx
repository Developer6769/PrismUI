import { useState } from "react";
import { Bell, ChevronDown, CircleHelp, Check, Folder, Settings, UsersRound } from "lucide-react";
import { cn } from "../cn";
import { DButton, DEyebrow } from "./kit";
import { helper, panel } from "./classes";
import { useAuto, useDemo } from "./context";
import { useTypingScript } from "./typing";

export function DialogDemo({ destructive }: { destructive?: boolean }) {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <div className={cn(panel, "grid gap-3 shadow-2xl")}>
      <span className="grid size-9 place-items-center rounded-lg bg-demo/15 text-demo"><CircleHelp size={17} /></span>
      <DEyebrow>{done ? "Action complete" : destructive ? "Are you sure?" : "Quick note"}</DEyebrow>
      <h3 key={String(done)} className="animate-fade-up text-xl font-medium tracking-tight">{done ? (destructive ? "Member removed." : "Note saved.") : destructive ? "Remove this member?" : "A thought worth keeping."}</h3>
      <p key={`p${done}`} className="animate-fade-up text-sm text-d-muted">{done ? "Everything is up to date." : destructive ? "They’ll lose access to this workspace and its projects." : "Capture a small idea before it gets away."}</p>
      <div className="mt-2 flex justify-end gap-2">
        <DButton kind="secondary" onClick={() => setDone(false)}>Cancel</DButton>
        <DButton kind={destructive && !done ? "danger" : "primary"} onClick={() => setDone(true)}>{done ? "Done" : destructive ? "Remove member" : "Save note"}</DButton>
      </div>
    </div>
  );
}

export function DropdownDemo() {
  const [open, setOpen] = useAuto((step) => step === 1);
  return (
    <div className="relative min-h-44 w-52">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between rounded-demo border border-d-line bg-d-bg px-3.5 py-2.5 text-sm">More actions <ChevronDown size={14} className={cn("transition", open && "rotate-180")} /></button>
      {open && (
        <div className="absolute inset-x-0 top-12 grid animate-pop gap-0.5 rounded-xl border border-d-line bg-d-bg p-1.5 text-sm shadow-xl">
          {["Duplicate project", "Share with team", "Move to archive"].map((item) => <button key={item} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-left transition hover:bg-d-soft">{item}</button>)}
        </div>
      )}
    </div>
  );
}

export function TooltipDemo() {
  const { step } = useDemo();
  return (
    <button className="group relative inline-flex items-center gap-2 rounded-demo border border-d-line bg-d-bg px-4 py-2.5 text-sm">
      A little more context <CircleHelp size={16} className="text-d-muted" />
      <span role="tooltip" className={cn("pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-d-fg px-3 py-1.5 text-xs text-d-stage opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100", step === 1 && "opacity-100")}>Your changes are saved automatically.</span>
    </button>
  );
}

function Dismissible({ icon, title, note, restore, tone }: { icon: React.ReactNode; title: string; note: string; restore: string; tone: string }) {
  const [shown, setShown] = useAuto((step) => step !== 1);
  if (!shown) return <DButton kind="secondary" onClick={() => setShown(true)}>{restore} <Bell size={14} /></DButton>;
  return (
    <div className="flex w-full max-w-sm animate-pop items-center gap-3 rounded-xl border border-d-line bg-d-bg p-3 shadow-xl">
      <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", tone)}>{icon}</span>
      <span className="flex-1 text-sm"><strong className="block font-medium">{title}</strong><small className="text-xs text-d-muted">{note}</small></span>
      <button onClick={() => setShown(false)} aria-label={`Dismiss ${restore.toLowerCase().replace("show ", "")}`} className="px-1 text-lg leading-none text-d-muted hover:text-d-fg">×</button>
    </div>
  );
}

export function ToastDemo() {
  return <Dismissible icon={<Check size={15} />} title="Changes saved" note="Your work is up to date." restore="Show notification" tone="bg-emerald-500/15 text-emerald-400" />;
}
export function AlertDemo() {
  return <Dismissible icon={<Bell size={14} />} title="Maintenance window" note="We’ll be making improvements Sunday at 02:00." restore="Show alert" tone="bg-amber-500/15 text-amber-400" />;
}

export function Disclosure({ items }: { items: Array<[string, string]> }) {
  const [open, setOpen] = useAuto((step) => step % 2);
  return (
    <div className="grid w-full max-w-sm divide-y divide-d-line rounded-xl border border-d-line bg-d-bg">
      {items.map(([question, answer], index) => (
        <div key={question} className="px-4">
          <button onClick={() => setOpen(open === index ? 2 : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-medium">{question}<ChevronDown size={14} className={cn("shrink-0 text-d-muted transition", open === index && "rotate-180")} /></button>
          {open === index && <p className="animate-fade-up pb-4 text-sm text-d-muted">{answer}</p>}
        </div>
      ))}
    </div>
  );
}

export function AccordionDemo() {
  return <Disclosure items={[["Can I customize the components?", "Absolutely. Every component is a starting point for your own design system."], ["Do I need extra dependencies?", "No, the examples use familiar React and CSS patterns."]]} />;
}

export function CommandMenuDemo() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [chosen, setChosen] = useState(false);
  useTypingScript((step, { typeText }) => {
    if (step === 0) { setQuery(""); setSelected(0); setChosen(false); }
    if (step === 2) typeText("settings", setQuery, 0, () => setChosen(true));
  });
  const commands = [["Create a project", Folder], ["Invite a teammate", UsersRound], ["Open settings", Settings]] as const;
  const results = commands.filter(([name]) => !query || name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-d-line bg-d-bg text-sm shadow-2xl">
      <div className="flex items-center gap-3 border-b border-d-line px-4 py-3">
        <input aria-label="Search commands" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search commands…" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-d-muted/70" />
        <kbd className="rounded border border-d-line px-1.5 text-[10px] text-d-muted">ESC</kbd>
      </div>
      <div className="grid gap-0.5 p-1.5">
        <DEyebrow className="px-2.5 py-1.5">Suggested</DEyebrow>
        {results.map(([name, Icon], index) => (
          <button key={name} onClick={() => { setSelected(index); setChosen(true); }} className={cn("flex items-center gap-3 rounded-lg px-2.5 py-2 text-left transition", index === selected ? "bg-demo/15 text-demo" : "hover:bg-d-soft")}><Icon size={14} />{name}<span className="ml-auto text-d-muted">↵</span></button>
        ))}
        {chosen && <small className={cn(helper, "px-2.5 py-1 text-emerald-400")}>Command selected</small>}
      </div>
    </div>
  );
}

