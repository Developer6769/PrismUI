import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function DocsFooterCta() {
  return (
    <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5">
      <span className="text-sm"><strong className="block font-medium text-fg">Ready when you are.</strong><small className="text-xs text-muted">Find a component and make it yours.</small></span>
      <Link to="/components" className="inline-flex items-center gap-2 text-sm font-medium text-accent">Open the library <ArrowRight size={14} /></Link>
    </div>
  );
}
