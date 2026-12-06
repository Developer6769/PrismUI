import { useState } from "react";
import { useTypingScript } from "../typing";

export function SearchDemo() {
  const [value, setValue] = useState("");
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("brand identity", setValue);
  });
  return (
    <label className="flex h-11 w-full max-w-sm items-center gap-3 rounded-full border border-d-line bg-d-bg px-4 text-d-muted transition focus-within:border-demo">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Search anything…" className="min-w-0 flex-1 bg-transparent text-sm text-d-fg outline-none placeholder:text-d-muted/70" />
      {value && <span className="hidden whitespace-nowrap text-[11px] @sm:inline">Press enter to search</span>}
    </label>
  );
}
