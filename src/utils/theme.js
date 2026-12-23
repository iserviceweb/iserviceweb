// Time-based auto dark mode with manual override support.
//
// Resolution order:
//   1. Manual choice stored in localStorage (`isw-theme` = "dark" | "light").
//   2. Local time between 18:00 and 06:00 -> dark.
//   3. OS/browser `prefers-color-scheme: dark` -> dark.
//   4. Otherwise light.
//
// index.html carries the same logic inline so the correct theme is applied
// before first paint (no flash of light mode on night loads).

export const THEME_STORAGE_KEY = "isw-theme";
export const DARK_START_HOUR = 18; // 6:00 PM
export const DARK_END_HOUR = 6; // 6:00 AM

const DARK_QUERY = "(prefers-color-scheme: dark)";

export function isNightTime(date = new Date()) {
  const hour = date.getHours();
  return hour >= DARK_START_HOUR || hour < DARK_END_HOUR;
}

export function getStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "dark" || stored === "light" ? stored : null;
  } catch {
    return null;
  }
}

export function getSystemTheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function resolveTheme(date = new Date()) {
  const stored = getStoredTheme();
  if (stored) return stored;
  if (isNightTime(date)) return "dark";
  return getSystemTheme();
}

export function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

let cleanup = null;

export function initTheme() {
  if (typeof window === "undefined") return;

  const sync = () => applyTheme(resolveTheme());
  sync();

  if (cleanup) return;

  // React to OS scheme changes while the user has not made a manual choice.
  const mediaQuery = window.matchMedia ? window.matchMedia(DARK_QUERY) : null;
  const handleMediaChange = () => {
    if (!getStoredTheme()) sync();
  };
  if (mediaQuery) {
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleMediaChange);
    }
  }

  // Re-check on an interval so a page left open across 18:00 / 06:00 flips.
  const intervalId = window.setInterval(() => {
    if (!getStoredTheme()) sync();
  }, 60 * 1000);

  cleanup = () => {
    window.clearInterval(intervalId);
    if (mediaQuery) {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else if (mediaQuery.removeListener) {
        mediaQuery.removeListener(handleMediaChange);
      }
    }
    cleanup = null;
  };
}

// Manual toggle entry points (used by the footer theme control).
export function setManualTheme(theme) {
  if (theme !== "dark" && theme !== "light") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable: still apply for this page view.
  }
  applyTheme(theme);
}

export function clearManualTheme() {
  try {
    window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // ignore
  }
  const theme = resolveTheme();
  applyTheme(theme);
  return theme;
}

export function toggleManualTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  const next = current === "dark" ? "light" : "dark";
  setManualTheme(next);
  return next;
}
