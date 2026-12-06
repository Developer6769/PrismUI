import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { PreviewPlaceholder } from "./PreviewPlaceholder";

const ComponentDemo = lazy(() => import("../demos/ComponentDemo"));

/** Renders the live demo only once the card is close to the viewport. */
export function LazyPreview({ kind }: { kind: string }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [loadPreview, setLoadPreview] = useState(() => !("IntersectionObserver" in window));

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || loadPreview) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadPreview(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(preview);
    return () => observer.disconnect();
  }, [loadPreview]);

  return (
    <div
      ref={previewRef}
      className="relative flex h-48 items-center justify-center overflow-hidden border-b border-line bg-[#0e0e11] bg-[linear-gradient(#ffffff07_1px,transparent_1px),linear-gradient(90deg,#ffffff07_1px,transparent_1px)] bg-[size:22px_22px]"
    >
      {loadPreview ? (
        <Suspense fallback={<PreviewPlaceholder />}>
          <ComponentDemo kind={kind} compact />
        </Suspense>
      ) : <PreviewPlaceholder />}
    </div>
  );
}
