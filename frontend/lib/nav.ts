// The app's sections, in one list for both navigations: the top tabs on
// wider screens show them all; on phones the bottom bar shows four (Home,
// Log, History, Vaccines) and "More" opens a sheet with the rest. Insights
// are part of the Log page (under the form). Tested in lib/nav.test.ts.

import type { IconName } from "../app/ui/Icon";
import { WELLBEING_ENABLED } from "./features.ts";

export type NavItem = { key: string; label: string; href: string; icon: IconName };

/** Sections that belong to a child, as /children/{id}/{segment}. */
const CHILD_SECTIONS: { key: string; label: string; icon: IconName }[] = [
  { key: "log", label: "Log", icon: "plusCircle" },
  { key: "history", label: "History", icon: "list" },
  { key: "vaccines", label: "Vaccines", icon: "shield" },
  { key: "growth", label: "Growth", icon: "trendUp" },
  { key: "guide", label: "Guide", icon: "book" },
  { key: "appointments", label: "Appointments", icon: "calendar" },
];

/** Settings: a gear in the header on wide screens, and last in the phone's
 * More sheet, rather than one more top tab. */
export const SETTINGS_ITEM: NavItem = { key: "settings", label: "Settings", href: "/settings", icon: "settings" };

export const BOTTOM_BAR_KEYS = ["home", "log", "history", "vaccines"] as const;

/** Every section, in order. With no child yet, the child sections lead
 * Home, where a child is added. */
export function navItems(childId: string | null, isProvider: boolean): NavItem[] {
  return [
    { key: "home", label: "Home", href: "/dashboard", icon: "home" },
    ...CHILD_SECTIONS.map((section) => ({
      ...section,
      href: childId ? `/children/${childId}/${section.key}` : "/dashboard",
    })),
    { key: "questions", label: "Questions", href: "/questions", icon: "question" },
    ...(WELLBEING_ENABLED ? [{ key: "wellbeing", label: "Wellbeing", href: "/wellbeing", icon: "heart" as const }] : []),
    { key: "help-board", label: "Help board", href: "/help-board", icon: "message" },
    ...(isProvider && WELLBEING_ENABLED ? [{ key: "alerts", label: "Alerts", href: "/alerts", icon: "alertTriangle" as const }] : []),
  ];
}

/** Which section a path is in. The old care-log address is now History,
 * the old Insights address is part of Log, and the pediatrician summary is
 * opened from Appointments. */
export function activeNavKey(pathname: string): string | null {
  if (pathname === "/dashboard") return "home";
  const child = /^\/children\/[^/]+\/([^/]+)/.exec(pathname);
  if (child) {
    if (child[1] === "care-log") return "history";
    if (child[1] === "insights") return "log";
    if (child[1] === "share") return "appointments";
    return CHILD_SECTIONS.some((s) => s.key === child[1]) ? child[1] : null;
  }
  for (const key of ["questions", "wellbeing", "help-board", "alerts", "settings"]) {
    if (pathname === `/${key}` || pathname.startsWith(`/${key}/`)) return key;
  }
  return null;
}

/** The bottom bar's items, and what goes in the More sheet. */
export function splitForBottomBar(items: NavItem[]): { bar: NavItem[]; more: NavItem[] } {
  const inBar = (item: NavItem) => (BOTTOM_BAR_KEYS as readonly string[]).includes(item.key);
  return { bar: items.filter(inBar), more: items.filter((item) => !inBar(item)) };
}
