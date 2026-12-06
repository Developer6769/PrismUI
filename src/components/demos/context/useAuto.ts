import { useState } from "react";
import { useDemo } from "./useDemo";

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
