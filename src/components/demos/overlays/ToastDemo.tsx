import { Check } from "lucide-react";
import { Dismissible } from "./Dismissible";

export function ToastDemo() {
  return <Dismissible icon={<Check size={15} />} title="Changes saved" note="Your work is up to date." restore="Show notification" tone="bg-emerald-500/15 text-emerald-400" />;
}
