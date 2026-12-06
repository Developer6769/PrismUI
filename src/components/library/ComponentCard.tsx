import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { LibraryComponent } from "../../types/LibraryComponent";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";

const ComponentDemo = lazy(() => import("../demos/ComponentDemo"));

function PreviewPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="h-2/5 w-3/4 max-w-60 animate-shimmer rounded-lg border border-white/5 bg-[linear-gradient(110deg,#141418_28%,#1c1c22_42%,#141418_56%)] bg-[length:220%_100%]"
    />
  );
}

export default function ComponentCard({ component }: { component: LibraryComponent }) {
  const { copied, copy } = useCopyToClipboard();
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

  async function copyCode() {
    const { getComponentCode } = await import("../../utils/componentCode");
    await copy(getComponentCode(component));
  }

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-xl hover:shadow-black/20">
      <div
        ref={previewRef}
        className="relative flex h-48 items-center justify-center overflow-hidden border-b border-line bg-[#0e0e11] bg-[linear-gradient(#ffffff07_1px,transparent_1px),linear-gradient(90deg,#ffffff07_1px,transparent_1px)] bg-[size:22px_22px]"
      >
        {loadPreview ? (
          <Suspense fallback={<PreviewPlaceholder />}>
            <ComponentDemo kind={component.kind} compact />
          </Suspense>
        ) : <PreviewPlaceholder />}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium text-accent">{component.category}</span>
        <h3 className="mt-1 text-base font-medium tracking-tight text-fg">{component.name}</h3>
        <p className="mb-4 mt-2 flex-1 text-sm leading-6 text-muted">{component.description}</p>
        <div className="flex items-center justify-between border-t border-line-soft pt-3 text-xs">
          <Link className="inline-flex items-center gap-1.5 text-muted transition hover:text-accent" to={`/components/${component.slug}`}>
            View component <ArrowUpRight size={14} />
          </Link>
          <button
            className="inline-flex items-center gap-1.5 text-muted transition hover:text-accent"
            onClick={() => void copyCode()}
            aria-label={`Copy ${component.name} code`}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy code"}
          </button>
        </div>
      </div>
    </article>
  );
}
