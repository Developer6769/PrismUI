import { LayoutDashboard, ShieldCheck, UsersRound } from "lucide-react";
import { cn } from "../../../utils/cn";
import { highlight } from "../classes";
import { useDemo } from "../context/useDemo";

export function FeaturesDemo() {
  const { step } = useDemo();
  const items = [
    { number: "01", icon: <LayoutDashboard size={15} />, title: "Less busywork", copy: "Give important work more room to breathe.", tag: "Made for focus" },
    { number: "02", icon: <UsersRound size={15} />, title: "Better together", copy: "Bring people into the same conversation.", tag: "Built for teams" },
    { number: "03", icon: <ShieldCheck size={15} />, title: "Made to last", copy: "A reliable foundation that grows with you.", tag: "Ready to grow" },
  ];
  return (
    <div className="grid w-full max-w-2xl grid-cols-3 gap-2 @sm:gap-3">
      {items.map((item, index) => (
        <article key={item.number} className={cn("rounded-xl border border-d-line bg-d-bg p-3 transition @sm:p-4", highlight(step === index))}>
          <div className="flex items-center justify-between"><span className="grid size-8 place-items-center rounded-lg bg-demo/15 text-demo">{item.icon}</span><span className="font-mono text-[10px] text-d-muted">{item.number} / 03</span></div>
          <h2 className="mt-3 text-xs font-medium @sm:mt-4 @sm:text-base">{item.title}</h2>
          <p className="mt-1 text-[10px] leading-4 text-d-muted @sm:text-xs @sm:leading-5">{item.copy}</p>
          <span className="mt-3 flex items-center gap-1.5 text-[8px] font-medium uppercase tracking-wider text-demo @sm:mt-4 @sm:text-[10px]"><i className="size-1 rounded-full bg-demo" />{item.tag}</span>
        </article>
      ))}
    </div>
  );
}
