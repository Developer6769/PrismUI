import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { DocsSection } from "./DocsSection";
import { inlineLink } from "./inlineLink";

export function ComponentsSection() {
  return (
      <DocsSection id="components" step="03 — Find your piece" title="Browse. Preview. Make it yours.">
        <p>Every component has its own live preview. Try out different colors and border radii, switch between light and dark, and resize the canvas to check responsive layouts before copying the code.</p>
        <Link to="/components" className={inlineLink}>Explore all components <ArrowRight size={14} /></Link>
      </DocsSection>
  );
}
