import { useAuto } from "../context/useAuto";

export function RangeDemo() {
  const [value, setValue] = useAuto((step) => [5, 12, 20][step]);
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex items-center justify-between"><strong className="font-medium">Team size</strong><span className="text-d-muted">{value} people</span></div>
      <input type="range" min="2" max="24" value={value} onChange={(event) => setValue(Number(event.target.value))} aria-label="Team size" className="w-full accent-[var(--demo-accent)]" />
      <div className="flex justify-between text-xs text-d-muted"><span>2</span><span>24</span></div>
    </div>
  );
}
