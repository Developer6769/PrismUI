import { useEffect } from "react";

const SITE = "Prism UI";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Build faster. Design better.`;
  }, [title]);
}
