import { useState, type CSSProperties, type FormEvent } from "react";
import { Check } from "lucide-react";

import { cn } from "../../utils/cn";
import { normalizeHexColor } from "../../utils/normalizeHexColor";
import { accents } from "../../data/accents";

import { settingRow } from "./settingRow";

export function AccentSetting({ accent, onChange }: { accent: string; onChange: (accent: string) => void }) {
  const [accentCode, setAccentCode] = useState(accent);
  const [accentError, setAccentError] = useState("");

  function applyCustomAccent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const color = normalizeHexColor(accentCode);
    if (!color) {
      setAccentError("Enter a 3- or 6-digit hex code, like #A78BFA.");
      return;
    }
    onChange(color);
    setAccentCode(color);
    setAccentError("");
  }

  return (
      <div className={settingRow}>
        <span><strong className="block text-sm font-medium">Accent color</strong><small className="text-xs text-muted">Set a new tone for this piece.</small></span>
        <div className="flex flex-col gap-2 sm:items-end">
          <div className="flex flex-wrap gap-1.5">
            {accents.map((color) => (
              <button key={color.value} onClick={() => { onChange(color.value); setAccentCode(color.value); setAccentError(""); }}
                style={{ "--swatch": color.value } as CSSProperties} aria-label={`${color.name} accent`} title={color.name}
                className={cn("grid size-7 place-items-center rounded-full bg-[var(--swatch)] text-black/70 ring-offset-2 ring-offset-surface transition hover:scale-110", accent === color.value && "ring-2 ring-fg")}>
                {accent === color.value && <Check size={12} />}
              </button>
            ))}
          </div>
          <form className="flex gap-2" onSubmit={applyCustomAccent}>
            <input value={accentCode} onChange={(event) => { setAccentCode(event.target.value); setAccentError(""); }} maxLength={7} placeholder="#A78BFA"
              aria-label="Custom accent color hex code" aria-invalid={Boolean(accentError)} aria-describedby={accentError ? "accent-code-error" : undefined}
              className="h-8 w-28 rounded-md border border-line bg-surface-2 px-2.5 font-mono text-xs outline-none focus:border-accent" />
            <button type="submit" className="h-8 rounded-md border border-line px-3 text-xs text-muted transition hover:text-fg">Apply</button>
          </form>
          {accentError && <small className="text-xs text-red-400" id="accent-code-error" role="alert">{accentError}</small>}
        </div>
      </div>
  );
}
