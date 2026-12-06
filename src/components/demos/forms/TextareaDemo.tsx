import { useState } from "react";
import { cn } from "../../../utils/cn";
import { field, helper } from "../classes";
import { useTypingScript } from "../typing";
import { label } from "./classes";

export function TextareaDemo() {
  const [value, setValue] = useState("");
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("Initial concept is ready for review.", setValue);
  });
  return (
    <label className={cn(label, "w-full max-w-xs")}>Project notes
      <textarea value={value} onChange={(event) => setValue(event.target.value)} placeholder="What should the team know?" rows={4} className={cn(field, "h-auto resize-none py-2.5")} />
      <small className={helper}>Share context with everyone on the project.</small>
    </label>
  );
}
