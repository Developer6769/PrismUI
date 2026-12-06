import { useState } from "react";
import { cn } from "../../../utils/cn";
import { field } from "../classes";
import { useTypingScript } from "../typing";
import { label } from "./classes";

export function ValidationDemo() {
  const [value, setValue] = useState("");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("alex@example", setValue);
    if (step === 2) typeText("alex@example.com", setValue);
  });
  return (
    <label className={cn(label, "w-full max-w-xs")}>Email address
      <input type="email" value={value} onChange={(event) => setValue(event.target.value)} aria-invalid={!valid}
        className={cn(field, valid ? "border-emerald-500" : value && "border-red-500 focus:border-red-500")} />
      <small className={cn("text-xs", valid ? "text-emerald-400" : "text-red-400")}>{valid ? "Email address looks good." : "Please enter a complete email address."}</small>
    </label>
  );
}
