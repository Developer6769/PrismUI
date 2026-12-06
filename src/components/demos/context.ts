import { createContext, useContext, useState, type CSSProperties } from "react";

export interface DemoContextValue {
  /** Autoplay step (0, 1, 2) — advances while the demo is on screen and untouched. */
  step: number;
  /** True while autoplay is allowed to drive the demo. */
  playing: boolean;
  variation: string;
}

export const DemoContext = createContext<DemoContextValue>({ step: 0, playing: false, variation: "Default" });

export function useDemo() {
  return useContext(DemoContext);
}

/**
 * State that follows the autoplay script until the visitor changes it.
 * `auto(step)` is the scripted value; once `set` is called, the visitor's value wins.
 */
export function useAuto<T>(auto: (step: number) => T) {
  const { step } = useDemo();
  const [override, setOverride] = useState<{ value: T } | null>(null);
  const value = override ? override.value : auto(step);
  return [value, (next: T) => setOverride({ value: next })] as const;
}

export function demoThemeVars(light: boolean, accent: string, radius: number): CSSProperties {
  const palette = light
    ? { "--d-stage": "#f4f2f7", "--d-bg": "#ffffff", "--d-soft": "#efedf3", "--d-fg": "#1d1a24", "--d-muted": "#5f5c68", "--d-line": "#dedbe5" }
    : { "--d-stage": "#101013", "--d-bg": "#17171c", "--d-soft": "#1f1f26", "--d-fg": "#f1f0f3", "--d-muted": "#9a98a1", "--d-line": "#2a2a32" };
  return { ...palette, "--demo-accent": accent, "--demo-radius": `${radius}px` } as CSSProperties;
}
