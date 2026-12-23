import { useCallback, useEffect, useState } from "react";
import {
  applyTheme,
  clearManualTheme,
  getStoredTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
} from "./theme";

function getCurrentTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

// React binding for the theme utilities. Reflects the theme that is actually
// applied (auto or manual) and lets a control toggle it for the current view.
export function useTheme() {
  const [theme, setTheme] = useState(getCurrentTheme);
  const [isManual, setIsManual] = useState(() => getStoredTheme() !== null);

  useEffect(() => {
    const sync = () => {
      setTheme(getCurrentTheme());
      setIsManual(getStoredTheme() !== null);
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const handleStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        applyTheme(resolveTheme());
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable: still apply for this page view.
    }
    applyTheme(next);
    return next;
  }, []);

  // Removes the manual override and returns to auto (time + system setting).
  const resetTheme = useCallback(() => clearManualTheme(), []);

  return {
    theme,
    isDark: theme === "dark",
    isManual,
    toggleTheme,
    resetTheme,
  };
}
