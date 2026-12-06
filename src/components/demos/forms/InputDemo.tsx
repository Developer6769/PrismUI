import { useState } from "react";
import { cn } from "../../../utils/cn";
import { field, helper } from "../classes";
import { useTypingScript } from "../typing";
import { label } from "./classes";

export function InputDemo() {
  const [value, setValue] = useState("");
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("alex@example.com", setValue);
  });
  return (
    <label className={cn(label, "w-full max-w-xs")}>Email address
      <input type="email" value={value} onChange={(event) => setValue(event.target.value)} placeholder="you@company.com" className={field} />
      <small className={helper}>We’ll only use this to send your receipt.</small>
    </label>
  );
}
