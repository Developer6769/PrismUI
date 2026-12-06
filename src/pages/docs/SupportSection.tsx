import { ExternalLink } from "lucide-react";
import { ISSUES_URL } from "../../data/site";
import { DocsSection } from "./DocsSection";
import { inlineLink } from "./inlineLink";

export function SupportSection() {
  return (
      <DocsSection id="support" step="06 — We're here" title="Need a hand?">
        <p>Found a bug or have an idea? Open an issue on the project repository, or send a note and we'll help you get unstuck.</p>
        <a className={inlineLink} href={ISSUES_URL} target="_blank" rel="noreferrer">Open an issue <ExternalLink size={13} /></a>
      </DocsSection>
  );
}
