import { Check, Copy } from "lucide-react";
import type { LibraryComponent } from "../../types/LibraryComponent";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";

export function CopyCodeButton({ component }: { component: LibraryComponent }) {
  const { copied, copy } = useCopyToClipboard();

  async function copyCode() {
    const { getComponentCode } = await import("../../utils/componentCode");
    await copy(getComponentCode(component));
  }

  return (
      <button
        className="inline-flex items-center gap-1.5 text-muted transition hover:text-accent"
        onClick={() => void copyCode()}
        aria-label={`Copy code for ${component.name}`}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Copied" : "Copy code"}
      </button>
  );
}
