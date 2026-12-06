import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HASH_WAIT_MS = 4000;

/**
 * Scrolls to the `#hash` target after navigation, or back to the top when there is none.
 * Pages are lazy-loaded, so the target may not exist yet: wait for it to appear.
 */
export function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      target?.scrollIntoView();
      return Boolean(target);
    };
    if (scrollToTarget()) return;

    window.scrollTo({ top: 0, behavior: "instant" });
    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const giveUp = window.setTimeout(() => observer.disconnect(), HASH_WAIT_MS);
    return () => {
      observer.disconnect();
      window.clearTimeout(giveUp);
    };
  }, [pathname, hash]);
}
