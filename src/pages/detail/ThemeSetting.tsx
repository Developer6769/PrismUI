import { Moon, Sun } from "lucide-react";
import { settingRow } from "./settingRow";
import { segment } from "./segment";

export function ThemeSetting({ light, onChange }: { light: boolean; onChange: (light: boolean) => void }) {
  return (
      <div className={settingRow}>
        <span><strong className="block text-sm font-medium">Preview theme</strong><small className="text-xs text-muted">See how it looks in your interface.</small></span>
        <div className="inline-flex rounded-lg border border-line bg-surface-2 p-0.5">
          <button className={segment(!light)} onClick={() => onChange(false)}><Moon size={13} /> Dark</button>
          <button className={segment(light)} onClick={() => onChange(true)}><Sun size={13} /> Light</button>
        </div>
      </div>
  );
}
