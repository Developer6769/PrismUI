import { type CSSProperties } from "react";

export function demoThemeVars(light: boolean, accent: string, radius: number): CSSProperties {
  const palette = light
    ? { "--d-stage": "#f4f2f7", "--d-bg": "#ffffff", "--d-soft": "#efedf3", "--d-fg": "#1d1a24", "--d-muted": "#5f5c68", "--d-line": "#dedbe5" }
    : { "--d-stage": "#101013", "--d-bg": "#17171c", "--d-soft": "#1f1f26", "--d-fg": "#f1f0f3", "--d-muted": "#9a98a1", "--d-line": "#2a2a32" };
  return { ...palette, "--demo-accent": accent, "--demo-radius": `${radius}px` } as CSSProperties;
}
