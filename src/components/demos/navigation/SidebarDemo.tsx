import { Bell, Folder, LayoutDashboard, Settings } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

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
