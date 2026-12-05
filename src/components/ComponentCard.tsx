import { ArrowUpRight, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { LibraryComponent } from "../data/components";
import { getComponentCode } from "../utils/componentCode";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import ComponentDemo from "./ComponentDemo";

export default function ComponentCard({ component }: { component: LibraryComponent }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <article className="component-card">
      <div className="component-card-preview">
        <ComponentDemo kind={component.kind} compact />
      </div>
      <div className="component-card-info">
        <div><span className="component-category">{component.category}</span><h3>{component.name}</h3></div>
        <p>{component.description}</p>
        <div className="component-card-actions">
          <Link className="card-link" to={`/components/${component.slug}`}>View component <ArrowUpRight size={14} /></Link>
          <button className="copy-button" onClick={() => void copy(getComponentCode(component))} aria-label={`Copy ${component.name} code`}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}</button>
        </div>
      </div>
    </article>
  );
}
