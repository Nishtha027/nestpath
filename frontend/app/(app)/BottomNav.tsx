"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useAppState } from "@/lib/app-state";
import { SETTINGS_ITEM, activeNavKey, navItems, splitForBottomBar } from "@/lib/nav";
import { Icon } from "../ui/Icon";
import { Sheet, type SheetHandle } from "../ui/Sheet";

/** Phones only: a bar fixed to the bottom with Home, Log, History and
 * Vaccines, and More, which opens a sheet with every other section. Each
 * button is taller than a 44px tap target, and the bar sits above the
 * home indicator on phones that have one. */
export function BottomNav() {
  const { caregiver } = useAuth();
  const { selectedChild } = useAppState();
  const pathname = usePathname();
  const sheet = useRef<SheetHandle>(null);

  const split = splitForBottomBar(navItems(selectedChild?.id ?? null, Boolean(caregiver?.isProvider)));
  const bar = split.bar;
  const more = [...split.more, SETTINGS_ITEM];
  const active = activeNavKey(pathname);
  const moreActive = more.some((item) => item.key === active);

  const tab = (isActive: boolean) =>
    `flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 text-xs ${
      isActive ? "font-bold text-night-yellow" : "font-semibold text-night-muted hover:text-on-night"
    }`;
  const iconPill = (isActive: boolean) =>
    `flex h-8 w-12 items-center justify-center rounded-full transition-colors ${isActive ? "bg-night-yellow text-night" : ""}`;

  return (
    <nav
      aria-label="Main"
      className="np-bottom-nav np-night fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.6rem+env(safe-area-inset-bottom))] md:hidden print:hidden"
    >
      {/* A floating forest bar, like the landing page's dark bands. */}
      <ul className="np-card mx-auto grid max-w-lg grid-cols-5 gap-1 rounded-[1.75rem] bg-night px-2 py-1.5">
        {bar.map((item) => {
          const isActive = item.key === active;
          return (
            <li key={item.key}>
              <Link href={item.href} aria-current={isActive ? "page" : undefined} className={tab(isActive)}>
                <span className={iconPill(isActive)}>
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-current={moreActive ? "page" : undefined}
            onClick={() => sheet.current?.open()}
            className={tab(moreActive)}
          >
            <span className={iconPill(moreActive)}>
              <Icon name="more" className="h-5 w-5" />
            </span>
            More
          </button>
        </li>
      </ul>

      <Sheet ref={sheet} title="More">
        <ul className="grid grid-cols-2 gap-2">
          {more.map((item) => {
            const isActive = item.key === active;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => sheet.current?.close()}
                  className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-sm ${
                    isActive
                      ? "border-primary-ink bg-blue-soft font-bold text-primary-ink"
                      : "border-line bg-surface font-semibold text-ink hover:bg-page"
                  }`}
                >
                  <Icon name={item.icon} className="h-5 w-5" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </Sheet>
    </nav>
  );
}
