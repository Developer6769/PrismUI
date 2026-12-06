import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

import TemplatePreview from "./TemplatePreview";

const BASE_WIDTH = 1100;
const BASE_HEIGHT = 700;

/** A non-interactive, scaled-down live render of a template, used as a card thumbnail. */
export default function TemplateThumb({ kind }: { kind: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "200px" });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const scale = width / BASE_WIDTH;
  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-surface-2" style={{ height: BASE_HEIGHT * scale || undefined, aspectRatio: scale ? undefined : `${BASE_WIDTH} / ${BASE_HEIGHT}` }}>
      {visible && scale > 0 && (
        <div aria-hidden="true" inert className="pointer-events-none absolute left-0 top-0 origin-top-left select-none" style={{ width: BASE_WIDTH, height: BASE_HEIGHT, transform: `scale(${scale})` }}>
          <TemplatePreview kind={kind} />
        </div>
      )}
    </div>
  );
}
