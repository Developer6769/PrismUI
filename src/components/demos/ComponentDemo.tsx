import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";
import { demoRegistry } from "./registry";
import { FitToBox } from "./FitToBox";
import { DemoContext } from "./context/DemoContext";
import { demoThemeVars } from "./context/demoThemeVars";

interface ComponentDemoProps {
  kind: string;
  accent?: string;
  radius?: number;
  light?: boolean;
  compact?: boolean;
  variation?: string;
}

/**
 * The stage a live component demo renders on. It owns the autoplay clock (steps 0 → 1 → 2) that
 * demos follow until the visitor touches them, plus the accent / radius / light-dark theme variables.
 */
export default function ComponentDemo({ kind, accent = "#a78bfa", radius = 12, light = false, compact = false, variation = "Default" }: ComponentDemoProps) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const [hovered, setHovered] = useState(false);
  // Card previews (compact) stay still until the pointer is over them; the detail page plays on its own.
  const playing = inView && !reduceMotion && !touched && (!compact || hovered);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % 3), 2200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const context = useMemo(() => ({ step, playing, variation }), [step, playing, variation]);
  const Demo = demoRegistry[kind];
  const touch = () => setTouched(true);
  const content = Demo ? <Demo /> : <p className="text-sm text-d-muted">Live component preview</p>;

  return (
    <motion.div
      ref={stageRef}
      style={demoThemeVars(light, accent, radius)}
      className={cn("flex w-full items-center justify-center overflow-hidden bg-d-stage text-d-fg transition-colors duration-200", compact ? "h-full p-4" : "min-h-80 p-6 sm:p-8")}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerDownCapture={touch}
      onKeyDownCapture={touch}
      onFocusCapture={touch}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <DemoContext value={context}>
        {compact ? <FitToBox>{content}</FitToBox> : <div className="@container flex w-full justify-center">{content}</div>}
      </DemoContext>
    </motion.div>
  );
}
