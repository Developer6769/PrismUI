import { Check, Copy, Package, Terminal } from "lucide-react";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { DocsSection } from "./DocsSection";
import { installCommand } from "./installCommand";

export function InstallationSection() {
  const { copied, copy } = useCopyToClipboard();

  return (
      <DocsSection id="installation" step="02 — Get set up" title="Make yourself at home.">
        <p>Use a component directly in your React project. Prism components are built with familiar patterns and are ready to adapt to your own design system.</p>
        <div className="overflow-hidden rounded-xl border border-line bg-[#0e0e11] text-[#d9d6de]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-[11px] uppercase tracking-[.14em] text-white/45">
            <Terminal size={14} /><span className="flex-1">Terminal</span>
            <button onClick={() => void copy(installCommand)} aria-label="Copy install command" className="grid size-7 place-items-center rounded-md text-white/60 transition hover:bg-white/10 hover:text-white">
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <code className="block overflow-x-auto px-4 py-4 font-mono text-sm"><i className="mr-2 not-italic text-violet-300">$</i>{installCommand}</code>
        </div>
        <p className="flex items-center gap-2 text-sm"><Package size={13} /> Add <code className="rounded bg-surface-3 px-1.5 py-0.5 font-mono text-xs text-fg">@import "tailwindcss";</code> to your CSS entry, then paste in a component.</p>
      </DocsSection>
  );
}
