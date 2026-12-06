import { cn } from "../../../utils/cn";
import { DEyebrow } from "../kit/DEyebrow";
import { useAuto } from "../context/useAuto";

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
