import { useCallback, useEffect, useRef, useState } from "react";

function legacyCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch (error) {
      console.error("Clipboard API failed, trying fallback.", error);
    }
    // navigator.clipboard is unavailable on insecure origins (e.g. http://192.168.x.x).
    if (!success) success = legacyCopy(text);

    window.clearTimeout(timer.current);
    setCopied(success);
    if (success) timer.current = window.setTimeout(() => setCopied(false), 1800);
  }, []);

  return { copied, copy };
}
