import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  copied: boolean;
  onCopy: () => void;
}

export function CopyButton({ copied, onCopy }: CopyButtonProps) {
  return (
    <button onClick={onCopy} aria-label="Copy code" className="inline-flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-sm text-muted transition hover:border-muted-2 hover:text-fg">
      {copied ? <Check size={14} /> : <Copy size={14} />}<span className="hidden sm:inline">{copied ? "Copied" : "Copy code"}</span>
    </button>
  );
}
