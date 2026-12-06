import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DButton } from "../kit/DButton";
import { useAuto } from "../context/useAuto";
import { Menu } from "./Menu";
import { menuItem } from "./classes";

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
