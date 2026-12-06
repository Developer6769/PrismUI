import { Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "../../utils/cn";
import type { Viewport } from "./Viewport";

const viewportIcons = { desktop: Monitor, tablet: Tablet, mobile: Smartphone } as const;

interface ViewportSwitcherProps {
  viewport: Viewport;
  onViewport: (viewport: Viewport) => void;
}

export function ViewportSwitcher({ viewport, onViewport }: ViewportSwitcherProps) {
  return (
    <div className="flex rounded-lg border border-line bg-surface-2 p-0.5">
      {(Object.keys(viewportIcons) as Viewport[]).map((name) => {
        const Icon = viewportIcons[name];
        return (
          <button key={name} aria-label={`${name[0].toUpperCase()}${name.slice(1)} preview`} aria-pressed={viewport === name} onClick={() => onViewport(name)}
            className={cn("grid size-7 place-items-center rounded-md transition", viewport === name ? "bg-surface-3 text-fg" : "text-muted hover:text-fg")}>
            <Icon size={14} />
          </button>
        );
      })}
    </div>
  );
}
