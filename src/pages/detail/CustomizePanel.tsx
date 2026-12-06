import { Eyebrow } from "../../components/ui/Eyebrow";
import { ThemeSetting } from "./ThemeSetting";
import { AccentSetting } from "./AccentSetting";
import { RadiusSetting } from "./RadiusSetting";
import { VariationSetting } from "./VariationSetting";

interface CustomizePanelProps {
  light: boolean;
  onLight: (light: boolean) => void;
  accent: string;
  onAccent: (accent: string) => void;
  radius: number;
  onRadius: (radius: number) => void;
  variation: string;
  onVariation: (variation: string) => void;
}

export function CustomizePanel({ light, onLight, accent, onAccent, radius, onRadius, variation, onVariation }: CustomizePanelProps) {
  return (
    <div>
      <div className="mb-2 flex items-end justify-between">
        <div><Eyebrow>Make it yours</Eyebrow><h2 className="mt-2 text-2xl font-medium tracking-tight">Play with the details.</h2></div>
        <span className="text-xs text-muted-2">01 — 04</span>
      </div>
      <div className="rounded-xl border border-line bg-surface px-5">
        <ThemeSetting light={light} onChange={onLight} />
        <AccentSetting accent={accent} onChange={onAccent} />
        <RadiusSetting radius={radius} onChange={onRadius} />
        <VariationSetting variation={variation} onChange={onVariation} />
      </div>
    </div>
  );
}
