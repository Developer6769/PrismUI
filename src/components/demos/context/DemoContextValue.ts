export interface DemoContextValue {
  /** Autoplay step (0, 1, 2) — advances while the demo is on screen and untouched. */
  step: number;
  /** True while autoplay is allowed to drive the demo. */
  playing: boolean;
  variation: string;
}
