import { Check } from "lucide-react";
import { DButton } from "../kit/DButton";
import { DEyebrow } from "../kit/DEyebrow";
import { useAuto } from "../context/useAuto";

export function PricingDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <article className="w-full max-w-xs rounded-2xl border border-d-line bg-d-bg p-6">
      <DEyebrow>Studio</DEyebrow>
      <p className="mt-3 text-4xl font-medium tracking-tight">$24 <small className="text-xs font-normal text-d-muted">/ seat / month</small></p>
      <p className="mt-2 text-sm text-d-muted">Room to do your best work, together.</p>
      <DButton className="mt-5 w-full" onClick={() => setDone(!done)}>{done ? "You’re on the list" : "Start your free trial"}</DButton>
      <ul className="mt-5 grid gap-2 text-sm">{["Unlimited projects", "Shared team library", "Thoughtful support"].map((item) => <li key={item} className="flex items-center gap-2"><Check size={14} className="text-demo" /> {item}</li>)}</ul>
    </article>
  );
}
