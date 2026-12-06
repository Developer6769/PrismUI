import { useEffect, useRef, useState, type ReactNode } from "react";

const COMPACT_WIDTH = 340;

/** Renders children on a fixed-width canvas and scales it down to fit the card preview. */
export function FitToBox({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = outer.current;
    const content = inner.current;
    if (!box || !content) return;
    const observer = new ResizeObserver(() => {
      setScale(Math.min(1, box.clientWidth / COMPACT_WIDTH, box.clientHeight / content.offsetHeight));
    });
    observer.observe(box);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={outer} className="relative h-full w-full overflow-hidden">
      <div ref={inner} className="@container absolute left-1/2 top-1/2 flex justify-center" style={{ width: COMPACT_WIDTH, transform: `translate(-50%, -50%) scale(${scale})` }}>{children}</div>
    </div>
  );
}
