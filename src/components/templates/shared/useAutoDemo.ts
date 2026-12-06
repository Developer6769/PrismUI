import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

import { createTypewriter } from "../../../utils/typewriter";

type Typewriter = ReturnType<typeof createTypewriter>;

/**
 * Runs a gentle looping demo (steps 1, 2, 0, ...) while the template is on screen,
 * and stops for good as soon as the visitor interacts with it.
 */
export function useAutoDemo(onStep: (step: number, typewriter: Typewriter) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const [interacted, setInteracted] = useState(false);
  const callback = useRef(onStep);

  useEffect(() => {
    callback.current = onStep;
  });

  useEffect(() => {
    if (!inView || reduceMotion || interacted) return;
    const typewriter = createTypewriter();
    let step = 0;
    const timer = window.setInterval(() => {
      step = (step + 1) % 3;
      callback.current(step, typewriter);
    }, 2200);
    return () => {
      window.clearInterval(timer);
      typewriter.cancel();
    };
  }, [inView, reduceMotion, interacted]);

  const stop = () => setInteracted(true);
  return {
    ref,
    handlers: { onPointerOverCapture: stop, onPointerDownCapture: stop, onKeyDownCapture: stop, onFocusCapture: stop },
  };
}
