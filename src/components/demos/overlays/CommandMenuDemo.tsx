import { useState } from "react";
import { Folder, Settings, UsersRound } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DEyebrow } from "../kit/DEyebrow";
import { helper } from "../classes";
import { useTypingScript } from "../typing";

export function CommandMenuDemo() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [chosen, setChosen] = useState(false);
  useTypingScript((step, { typeText }) => {
    if (step === 0) { setQuery(""); setSelected(0); setChosen(false); }
    if (step === 2) typeText("settings", setQuery, 0, () => setChosen(true));
  });
  const commands = [["Create a project", Folder], ["Invite a teammate", UsersRound], ["Open settings", Settings]] as const;
  const results = commands.filter(([name]) => !query || name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-d-line bg-d-bg text-sm shadow-2xl">
      <div className="flex items-center gap-3 border-b border-d-line px-4 py-3">
        <input aria-label="Search commands" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search commands…" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-d-muted/70" />
        <kbd className="rounded border border-d-line px-1.5 text-[10px] text-d-muted">ESC</kbd>
      </div>
      <div className="grid gap-0.5 p-1.5">
        <DEyebrow className="px-2.5 py-1.5">Suggested</DEyebrow>
        {results.map(([name, Icon], index) => (
          <button key={name} onClick={() => { setSelected(index); setChosen(true); }} className={cn("flex items-center gap-3 rounded-lg px-2.5 py-2 text-left transition", index === selected ? "bg-demo/15 text-demo" : "hover:bg-d-soft")}><Icon size={14} />{name}<span className="ml-auto text-d-muted">↵</span></button>
        ))}
        {chosen && <small className={cn(helper, "px-2.5 py-1 text-emerald-400")}>Command selected</small>}
      </div>
    </div>
  );
}
