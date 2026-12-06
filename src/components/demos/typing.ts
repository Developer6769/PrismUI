import { useEffect, useRef } from "react";

import { createTypewriter } from "../../utils/typewriter";

import { useDemo } from "./context/useDemo";

type Typewriter = ReturnType<typeof createTypewriter>;

/** Runs `script` each time the autoplay step changes (while autoplay is active). Timers are cleaned up automatically. */
export function useTypingScript(script: (step: number, typewriter: Typewriter) => void) {
  const { step, playing } = useDemo();
  const latest = useRef(script);

  useEffect(() => {
    latest.current = script;
  });

  useEffect(() => {
    if (!playing) return;
    const typewriter = createTypewriter();
    latest.current(step, typewriter);
    return () => typewriter.cancel();
  }, [step, playing]);
}
