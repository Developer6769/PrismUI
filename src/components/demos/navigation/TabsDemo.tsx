import { cn } from "../../../utils/cn";
import { DEyebrow } from "../kit/DEyebrow";
import { useAuto } from "../context/useAuto";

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
