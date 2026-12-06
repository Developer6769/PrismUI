import { Bot, Check } from "lucide-react";

import type { LibraryComponent } from "../../types/LibraryComponent";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { getComponentPrompt } from "../../docs/getComponentPrompt";

export function CopyForAiButton({ component }: { component: LibraryComponent }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <button type="button" onClick={() => void copy(getComponentPrompt(component))} className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm text-muted transition hover:border-muted-2 hover:text-fg">
      {copied ? <Check size={14} className="text-accent" /> : <Bot size={14} />}
      <span aria-live="polite">{copied ? "Copied for your AI tool" : "Copy for AI"}</span>
    </button>
  );
}
