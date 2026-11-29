"use client";

import { useState } from "react";
import type { GuideStage, MilestoneGroup } from "@/lib/guidance";
import { todayISO } from "@/lib/dates";
import { LINK } from "@/lib/ui";
import { Icon, type IconName } from "@/app/ui/Icon";
import { Chick } from "@/app/ui/illustrations";
import { Egg } from "./Egg";

// Each group has a short name, an icon and a color it fills its cards with
// once spotted. Text on every fill is ink (pairs tested in lib/contrast.ts).
const GROUPS: Record<MilestoneGroup, { short: string; icon: IconName; fill: string; tag: string }> = {
  "Social and emotional": { short: "Social", icon: "heart", fill: "bg-pink-soft", tag: "bg-pink-soft text-ink" },
  "Talking and understanding": { short: "Talking", icon: "message", fill: "bg-blue-soft", tag: "bg-blue-soft text-primary-ink" },
  "Thinking and learning": { short: "Thinking", icon: "bulb", fill: "bg-lime", tag: "bg-lime text-ink" },
  Moving: { short: "Moving", icon: "steps", fill: "bg-night-pink", tag: "bg-night-pink text-ink" },
};

/** Milestone -> the day it was spotted (YYYY-MM-DD), or "" if unknown. */
type Spotted = Record<string, string>;

// Kept in this browser only: a per-device convenience, not shared.
const storageKey = (childId: string, stageKey: string) => `nestpath.guide.${childId}.${stageKey}`;

function readSpotted(key: string): Spotted {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    // The first version stored a plain list of milestones.
    if (Array.isArray(parsed)) return Object.fromEntries(parsed.filter((v) => typeof v === "string").map((v) => [v, ""]));
    if (parsed && typeof parsed === "object") {
      return Object.fromEntries(Object.entries(parsed).filter(([, v]) => typeof v === "string")) as Spotted;
    }
  } catch {
    // fall through to nothing spotted
  }
  return {};
}

function shortDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/** "What most children do by 6 months" as a nest of eggs: each milestone is
 * a card, and spotting it hatches its egg and stamps the date. Remount per
 * stage (key) so it reads that stage's ticks. */
export function MilestoneChecklist({ stage, childId, name }: { stage: GuideStage; childId: string; name: string }) {
  const key = storageKey(childId, stage.key);
  const [spotted, setSpotted] = useState<Spotted>(() => readSpotted(key));
  const [filter, setFilter] = useState<MilestoneGroup | "all">("all");

  const all = (Object.entries(stage.milestones) as [MilestoneGroup, string[]][]).flatMap(([group, items]) =>
    items.map((item) => ({ group, item }))
  );
  const isSpotted = (item: string) => item in spotted;
  const done = all.filter((m) => isSpotted(m.item)).length;
  const complete = done === all.length;
  const shown = filter === "all" ? all : all.filter((m) => m.group === filter);

  function toggle(item: string) {
    setSpotted((prev) => {
      const next = { ...prev };
      if (item in next) delete next[item];
      else next[item] = todayISO();
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // still works for this visit
      }
      return next;
    });
  }

  const pills: { value: MilestoneGroup | "all"; label: string; icon?: IconName; count: string }[] = [
    { value: "all", label: "All", count: `${done}/${all.length}` },
    ...(Object.keys(GROUPS) as MilestoneGroup[]).map((group) => {
      const items = all.filter((m) => m.group === group);
      return {
        value: group,
        label: GROUPS[group].short,
        icon: GROUPS[group].icon,
        count: `${items.filter((m) => isSpotted(m.item)).length}/${items.length}`,
      };
    }),
  ];

  return (
    <section aria-labelledby="milestones-title" className="np-enter flex flex-col gap-4">
      {/* The nest: one egg per milestone. */}
      <div className="np-night np-grain relative isolate overflow-hidden rounded-[2rem] bg-night px-6 pt-6 pb-5 text-on-night sm:px-8 sm:pt-7">
        <div aria-hidden="true" className="np-dots-night absolute inset-0 -z-10" />
        <div aria-hidden="true" className="np-blob np-blob-lime np-loop-blob -right-24 -bottom-32 -z-10 h-72 w-72 opacity-20" />
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1.5">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-night-muted uppercase">
              <Icon name="sparkle" className="h-4 w-4 text-night-yellow" />
              Milestone nest
            </p>
            <h2 id="milestones-title" className="font-heading text-[clamp(1.5rem,3.6vw,2.1rem)] leading-tight font-semibold tracking-[-0.02em]">
              What most children do {stage.milestonesBy.toLowerCase()}
            </h2>
            <p className="max-w-md text-sm text-night-muted">
              Tap a card when you see {name} do it, and watch the egg hatch.
            </p>
          </div>
          <p className="shrink-0 text-right leading-none" aria-live="polite">
            <span className="font-heading text-[clamp(2.4rem,6vw,3.4rem)] font-semibold text-night-yellow tabular-nums">
              {done}
              <span className="text-night-muted">/{all.length}</span>
            </span>
            <span className="mt-1 block text-xs font-bold tracking-[0.16em] text-night-muted uppercase">spotted</span>
          </p>
        </div>

        <div aria-hidden="true" className="mt-5 flex flex-col">
          <div className="flex flex-wrap items-end justify-center gap-x-1.5 gap-y-2 px-2 sm:gap-x-3">
            {all.map((m, i) => (
              <span key={m.item} className={`inline-block ${isSpotted(m.item) ? "" : "np-loop-bob"}`} style={{ animationDelay: `${-i * 400}ms` }}>
                <Egg hatched={isSpotted(m.item)} className="h-10 w-8 sm:h-14 sm:w-11" />
              </span>
            ))}
          </div>
          {/* the nest itself */}
          <div className="-mt-1.5 h-3.5 rounded-full bg-night-raised shadow-[inset_0_-3px_0_rgba(0,0,0,0.25)]" />
        </div>
      </div>

      {complete && (
        <div className="np-enter flex items-center gap-4 rounded-[1.75rem] bg-lime p-4 text-ink sm:p-5">
          <span aria-hidden="true" className="np-cheer inline-flex">
            <Chick animated className="h-16 w-16" />
          </span>
          <p className="font-heading text-lg leading-snug font-semibold">
            Every egg hatched! {name} has done everything on this list. Peek ahead to see what&apos;s coming next.
          </p>
        </div>
      )}

      <div role="group" aria-label="Show milestones for" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {pills.map((p) => {
          const on = filter === p.value;
          return (
            <button
              key={p.value}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(p.value)}
              className={`np-press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition-colors ${
                on ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-surface text-ink hover:bg-blue-soft"
              }`}
            >
              {p.icon && <Icon name={p.icon} className="h-4 w-4" />}
              {p.label}
              <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${on ? "bg-on-primary text-primary" : "bg-neutral-bg text-ink"}`}>
                {p.count}
              </span>
            </button>
          );
        })}
      </div>

      <ul key={filter} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ group, item }, i) => {
          const look = GROUPS[group];
          const on = isSpotted(item);
          return (
            <li key={item} className="np-reveal" style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(item)}
                className={`np-press group relative flex h-full min-h-[9.5rem] w-full flex-col gap-3 overflow-hidden rounded-[1.5rem] border-2 p-4 text-left text-ink transition-colors ${
                  on
                    ? `${look.fill} np-soft-shadow border-transparent`
                    : "border-dashed border-line-strong bg-surface hover:border-primary hover:bg-page"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${on ? "bg-surface text-ink" : look.tag}`}>
                    <Icon name={look.icon} className="h-3.5 w-3.5" />
                    {look.short}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors ${
                      on ? "border-primary bg-primary text-on-primary" : "border-line-strong text-transparent group-hover:border-primary"
                    }`}
                  >
                    {on && (
                      <span className="np-pop-in inline-flex">
                        <Icon name="check" className="h-4 w-4" />
                      </span>
                    )}
                  </span>
                </span>
                <span className="font-heading text-[1.05rem] leading-snug font-semibold">{item}</span>
                <span className="mt-auto flex items-end justify-between gap-2">
                  {on ? (
                    <span className="np-stamp inline-flex items-center gap-1.5 rounded-lg border-2 border-primary bg-surface px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.14em] text-primary-ink uppercase">
                      <Icon name="sparkle" className="h-3.5 w-3.5" />
                      Spotted{spotted[item] ? ` · ${shortDate(spotted[item])}` : ""}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-muted">Tap when you see it</span>
                  )}
                  <Egg hatched={on} className="h-9 w-7 shrink-0 drop-shadow-sm" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-muted">Ticks stay on this device.</p>
        <a href={stage.milestonesUrl} target="_blank" rel="noreferrer" className={LINK}>
          The full CDC checklist
        </a>
      </div>
      {stage.screening && (
        <p className="inline-flex items-center gap-2 self-start rounded-2xl bg-pink-soft px-4 py-2.5 text-sm font-semibold text-ink">
          <Icon name="calendar" className="h-4 w-4 shrink-0" />
          {stage.screening}
        </p>
      )}
    </section>
  );
}
