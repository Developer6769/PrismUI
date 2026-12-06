import { Bell } from "lucide-react";
import { Dismissible } from "./Dismissible";

export function AlertDemo() {
  return <Dismissible icon={<Bell size={14} />} title="Maintenance window" note="We’ll be making improvements Sunday at 02:00." restore="Show alert" tone="bg-amber-500/15 text-amber-400" />;
}
