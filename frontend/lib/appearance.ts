// Appearance settings that have to apply before React runs (no React here,
// so app/layout.tsx can inline APPEARANCE_SCRIPT in <head> and the page
// never flashes the wrong theme). Settings and app/PreferenceSync.tsx use
// the same keys and rules through lib/preferences.ts. Tested in
// lib/appearance.test.ts.

export type ThemeChoice = "light" | "dark" | "system";
export type MotionChoice = "full" | "reduce";

export const THEME_KEY = "nestpath.theme";
export const MOTION_KEY = "nestpath.motion";

/** Light unless the parent picked dark, or picked "match my device" on a
 * device set to dark. Anything unrecognised counts as light. */
export function resolveTheme(choice: string | null, systemDark: boolean): "light" | "dark" {
  if (choice === "dark") return "dark";
  if (choice === "system") return systemDark ? "dark" : "light";
  return "light";
}

/** Sets data-theme and the np-calm class on <html> from what's stored.
 * Kept tiny and dependency-free: it's inlined as a string below. */
function applyFromStorage() {
  const h = document.documentElement;
  try {
    const t = localStorage.getItem("nestpath.theme");
    const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    h.setAttribute("data-theme", dark ? "dark" : "light");
    h.classList.toggle("np-calm", localStorage.getItem("nestpath.motion") === "reduce");
  } catch {
    h.setAttribute("data-theme", "light");
  }
}

export const APPEARANCE_SCRIPT = `(${applyFromStorage.toString()})();`;
