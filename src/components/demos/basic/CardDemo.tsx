import { ArrowRight } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DEyebrow } from "../kit/DEyebrow";
import { helper, panel } from "../classes";
import { useAuto } from "../context/useAuto";
import { Menu } from "./Menu";
import { menuItem } from "./classes";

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
