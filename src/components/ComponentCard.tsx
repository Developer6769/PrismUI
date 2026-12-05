import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { LibraryComponent } from "../data/components";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

const ComponentDemo = lazy(() => import("./ComponentDemo"));

export default function ComponentCard({ component }: { component: LibraryComponent }) {
  const { copied, copy } = useCopyToClipboard();
  const previewRef = useRef<HTMLDivElement>(null);
  const [loadPreview, setLoadPreview] = useState(false);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    if (!("IntersectionObserver" in window)) {
      setLoadPreview(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadPreview(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  async function copyCode() {
    const { getComponentCode } = await import("../utils/componentCode");
    await copy(getComponentCode(component));
  }

  return (
    <article className="component-card">
      <div className="component-card-preview" ref={previewRef}>
        {loadPreview ? (
          <Suspense fallback={<div className="component-demo-loading" aria-hidden="true" />}>
            <ComponentDemo kind={component.kind} compact />
          </Suspense>
        ) : <div className="component-demo-loading" aria-hidden="true" />}
      </div>
      <div className="component-card-info">
        <div><span className="component-category">{component.category}</span><h3>{component.name}</h3></div>
        <p>{component.description}</p>
        <div className="component-card-actions">
          <Link className="card-link" to={`/components/${component.slug}`}>View component <ArrowUpRight size={14} /></Link>
          <button className="copy-button" onClick={() => void copyCode()} aria-label={`Copy ${component.name} code`}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}</button>
        </div>
      </div>
    </article>
  );
}
