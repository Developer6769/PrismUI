import { Sparkles } from "lucide-react";
import { DocsSection } from "./DocsSection";

export function IntroductionSection() {
  return (
      <DocsSection id="introduction" step="01 — Hello there" title="Start with good building blocks.">
        <p>Prism is a collection of carefully considered interface patterns built for your real-world projects. Browse the library, preview each piece, and make it your own before it ever makes it into your codebase.</p>
        <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-tint text-accent"><Sparkles size={15} /></span>
          <span className="text-sm"><strong className="block font-medium text-fg">Made to be remixed.</strong>Every component is a starting point. Change the details, add your own touch, make something yours.</span>
        </div>
      </DocsSection>
  );
}
