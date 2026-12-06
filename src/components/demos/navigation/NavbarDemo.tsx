import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DButton } from "../kit/DButton";
import { useAuto } from "../context/useAuto";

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
