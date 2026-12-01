"use client";

import type { ReactNode } from "react";
import type { ThemeChoice } from "@/lib/appearance";
import { Icon, type IconName } from "@/app/ui/Icon";

/** A settings card: an icon badge, a title, one line on what it's for. */
export function SettingsCard({
  id,
  icon,
  badge,
  title,
  blurb,
  children,
}: {
  id: string;
  icon: IconName;
  badge: string;
  title: string;
  blurb: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="np-enter np-card flex scroll-mt-40 flex-col gap-5 rounded-[2rem] border border-line bg-surface p-5 sm:p-7"
    >
      <header className="flex items-start gap-4">
        <span aria-hidden="true" className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${badge}`}>
          <Icon name={icon} className="h-6 w-6" />
        </span>
        <div className="flex flex-col gap-0.5">
          <h2 id={`${id}-title`} className="font-heading text-[clamp(1.3rem,3vw,1.6rem)] leading-tight font-semibold text-ink">
            {title}
          </h2>
          <p className="text-sm text-muted">{blurb}</p>
        </div>
      </header>
      {children}
    </section>
  );
}

/** An on/off switch with its label and a line of help. */
export function Toggle({
  label,
  help,
  on,
  onChange,
}: {
  label: string;
  help: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-line bg-page px-4 py-3.5 text-left transition-colors hover:border-line-strong"
    >
      <span className="flex min-w-0 flex-col">
        <span className="font-bold text-ink">{label}</span>
        <span className="text-sm text-muted">{help}</span>
      </span>
      <span
        aria-hidden="true"
        className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 transition-colors ${
          on ? "border-primary bg-primary" : "border-line-strong bg-neutral-bg"
        }`}
      >
        <span
          className={`absolute top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full transition-[left] duration-300 ${
            on ? "left-[1.6rem] bg-on-primary text-primary" : "left-0.5 bg-surface text-muted"
          }`}
        >
          {on && <Icon name="check" className="h-3.5 w-3.5" />}
        </span>
      </span>
    </button>
  );
}

/** A small picture of a page in one theme, for the theme picker. */
function Preview({ scope }: { scope: "np-light-scope" | "np-dark-scope" }) {
  return (
    <span aria-hidden="true" className={`${scope} flex h-full w-full flex-col gap-1.5 bg-page p-2.5`}>
      <span className="h-3 w-full rounded-full bg-night" />
      <span className="flex flex-1 flex-col gap-1 rounded-lg border border-line bg-surface p-1.5">
        <span className="h-1.5 w-3/4 rounded-full bg-ink" />
        <span className="h-1.5 w-1/2 rounded-full bg-muted" />
        <span className="mt-auto h-3 w-1/2 rounded-full bg-primary" />
      </span>
    </span>
  );
}

const THEMES: { value: ThemeChoice; label: string; help: string }[] = [
  { value: "light", label: "Light", help: "Warm paper and forest green" },
  { value: "dark", label: "Dark", help: "Easy on the eyes at 3am" },
  { value: "system", label: "Match my device", help: "Follows your phone or computer" },
];

/** Light, dark or the device's choice, as three picture cards. */
export function ThemePicker({ value, onChange }: { value: ThemeChoice; onChange: (value: ThemeChoice) => void }) {
  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-2.5 sm:gap-3">
      {THEMES.map((t) => {
        const on = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(t.value)}
            className={`np-press flex flex-col gap-2.5 rounded-[1.4rem] border-2 p-2 text-left transition-colors sm:p-2.5 ${
              on ? "border-primary bg-blue-soft" : "border-line bg-page hover:border-line-strong"
            }`}
          >
            <span className="relative block h-20 overflow-hidden rounded-xl border border-line sm:h-24">
              {t.value === "system" ? (
                <span className="flex h-full">
                  <span className="w-1/2 overflow-hidden">
                    <Preview scope="np-light-scope" />
                  </span>
                  <span className="w-1/2 overflow-hidden">
                    <Preview scope="np-dark-scope" />
                  </span>
                </span>
              ) : (
                <Preview scope={t.value === "light" ? "np-light-scope" : "np-dark-scope"} />
              )}
              {on && (
                <span className="np-pop-in absolute top-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-on-primary">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
              )}
            </span>
            <span className="flex flex-col px-1 pb-1">
              <span className="text-sm font-bold text-ink">{t.label}</span>
              <span className="hidden text-xs text-muted sm:block">{t.help}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
