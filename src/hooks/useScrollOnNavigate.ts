import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the `#hash` target after navigation, or back to the top when there is none. */
export function useScrollOnNavigate() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
}
