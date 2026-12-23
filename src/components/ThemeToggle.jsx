import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "../utils/useTheme";

function ThemeToggle() {
  const { isDark, isManual, toggleTheme, resetTheme } = useTheme();

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        onClick={toggleTheme}
        className="inline-flex items-center gap-2 rounded-full border border-gray-300/70 dark:border-[#3a3a4a] bg-white/70 dark:bg-[#1d1d26] px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-[#d4d4de] transition-colors hover:border-[#8A1DFF]/50 hover:text-[#5A00CC] dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#16161d] sm:text-sm"
      >
        {isDark ? (
          <SunIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
        ) : (
          <MoonIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
        )}
        <span>Dark mode</span>
        <span
          aria-hidden="true"
          className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
            isDark ? "bg-[#8A1DFF]" : "bg-gray-300 dark:bg-[#3a3a4a]"
          }`}
        >
          <span
            className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
              isDark ? "translate-x-3.5" : "translate-x-0.5"
            }`}
          />
        </span>
      </button>
      {isManual && (
        <button
          type="button"
          onClick={resetTheme}
          title="Use automatic theme (time of day and system setting)"
          className="rounded-sm text-xs text-gray-600 dark:text-[#b0b0c0] underline-offset-2 transition-colors hover:text-[#5A00CC] hover:underline dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#16161d]"
        >
          Auto
        </button>
      )}
    </div>
  );
}

export default ThemeToggle;
