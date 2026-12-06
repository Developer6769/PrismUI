import { ExternalLink } from "lucide-react";
import { DocsSection } from "./DocsSection";
import { inlineLink } from "./inlineLink";

export function AccessibilitySection() {
  return (
      <DocsSection id="accessibility" step="05 — Built for everyone" title="Good design includes everyone.">
        <p>We aim for semantic markup, keyboard-friendly interactions, visible focus states, and clear labels. Adapt each component to meet the accessibility needs of your own product.</p>
        <a className={inlineLink} href="https://www.w3.org/WAI/" target="_blank" rel="noreferrer">Learn about web accessibility <ExternalLink size={13} /></a>
      </DocsSection>
  );
}
