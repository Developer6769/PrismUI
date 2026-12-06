import { ChevronDown } from "lucide-react";
import { settingRow } from "./settingRow";

export function VariationSetting({ variation, onChange }: { variation: string; onChange: (variation: string) => void }) {
  return (
      <div className={settingRow}>
        <span><strong className="block text-sm font-medium">Starting point</strong><small className="text-xs text-muted">Pick a variation that feels like you.</small></span>
        <label className="relative inline-flex">
          <select value={variation} onChange={(event) => onChange(event.target.value)} aria-label="Component variation"
            className="h-9 appearance-none rounded-lg border border-line bg-surface-2 pl-3 pr-8 text-sm outline-none focus:border-accent [&>option]:bg-surface">
            <option>Default</option><option>Soft</option><option>Outline</option>
          </select>
          <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
        </label>
      </div>
  );
}
