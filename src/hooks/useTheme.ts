import { useEffect, useState } from "react";

const STORAGE_KEY = "prism-theme";

function getInitialLight() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored === "light";
  } catch {
    // storage unavailable (private mode, blocked cookies) — fall through
  }
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ?? false;
}

export function useTheme() {
  const [light, setLight] = useState(getInitialLight);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, light ? "light" : "dark");
    } catch {
      // ignore
    }
    document.documentElement.classList.toggle("light-mode", light);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f4f3f6" : "#09090b");
  }, [light]);

  return { light, toggle: () => setLight((value) => !value) };
}
