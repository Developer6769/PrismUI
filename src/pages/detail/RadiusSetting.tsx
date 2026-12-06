import { settingRow } from "./settingRow";

export function RadiusSetting({ radius, onChange }: { radius: number; onChange: (radius: number) => void }) {
  return (
      <div className={settingRow}>
        <span><strong className="block text-sm font-medium">Corner radius</strong><small className="text-xs text-muted">Find the right amount of softness.</small></span>
        <div className="flex items-center gap-3">
          <input type="range" min="4" max="24" step="2" value={radius} onChange={(event) => onChange(Number(event.target.value))} aria-label="Corner radius" className="w-40 accent-[var(--purple)]" />
          <span className="w-10 text-right font-mono text-xs text-muted">{radius}px</span>
        </div>
      </div>
  );
}
