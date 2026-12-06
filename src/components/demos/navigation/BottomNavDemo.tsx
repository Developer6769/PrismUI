import { Bell, Folder, LayoutDashboard, Settings } from "lucide-react";
import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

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
