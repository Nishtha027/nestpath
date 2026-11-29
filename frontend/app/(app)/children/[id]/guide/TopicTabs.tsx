"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { GuideStage } from "@/lib/guidance";
import { Icon, type IconName } from "@/app/ui/Icon";
import { BearCub, Chick, Duckling } from "@/app/ui/illustrations";
import { Moon } from "./Moon";

type TopicKey = "play" | "feeding" | "sleep" | "safety";

type Look = {
  key: TopicKey;
  label: string;
  icon: IconName;
  intro: string;
  /** The tile when it isn't chosen: its icon badge. */
  badge: string;
  /** The tile when chosen, and the panel under it. */
  fill: string;
  /** A tip card inside the panel. */
  card: string;
  /** The numbered stepping stone. */
  stone: string;
  /** The dotted path between stones. */
  path: string;
  muted: string;
  art: () => ReactNode;
};

// Each topic has its own color, like the landing page's sections. Text on
// every fill uses the pairs tested in lib/contrast.ts.
const TOPICS: Look[] = [
  {
    key: "play",
    label: "Play",
    icon: "heart",
    intro: "Little games that build big skills.",
    badge: "bg-lime text-ink",
    fill: "bg-lime text-ink",
    card: "bg-surface text-ink",
    stone: "bg-primary text-on-primary",
    path: "border-primary",
    muted: "text-primary-ink",
    art: () => <Duckling animated className="h-28 w-28 sm:h-36 sm:w-36" />,
  },
  {
    key: "feeding",
    label: "Feeding",
    icon: "bottle",
    intro: "What, when, and what to skip for now.",
    badge: "bg-pink-soft text-ink",
    fill: "bg-pink-soft text-ink",
    card: "bg-surface text-ink",
    stone: "bg-primary text-on-primary",
    path: "border-primary",
    muted: "text-ink",
    art: () => <Chick animated className="h-28 w-28 sm:h-36 sm:w-36" />,
  },
  {
    key: "sleep",
    label: "Sleep",
    icon: "moon",
    intro: "Safe sleep, every nap and every night.",
    badge: "bg-night text-night-yellow",
    fill: "np-night bg-night text-on-night",
    card: "bg-night-raised text-on-night",
    stone: "bg-night-yellow text-night",
    path: "border-night-line",
    muted: "text-night-muted",
    art: () => (
      <span className="relative block h-28 w-28 sm:h-36 sm:w-36">
        <Moon className="absolute -top-3 -right-4 h-14 w-14 sm:h-16 sm:w-16" />
        <Chick resting className="h-full w-full" />
      </span>
    ),
  },
  {
    key: "safety",
    label: "Safety",
    icon: "shield",
    intro: "Small habits that prevent big accidents.",
    badge: "bg-blue-soft text-primary-ink",
    fill: "bg-blue-soft text-ink",
    card: "bg-surface text-ink",
    stone: "bg-primary text-on-primary",
    path: "border-primary",
    muted: "text-primary-ink",
    art: () => <BearCub happy className="h-28 w-28 sm:h-36 sm:w-36" />,
  },
];

/** Play, feeding, sleep and safety for one stage: four big tiles, and a
 * panel with a "start here" tip and the rest as stepping stones. */
export function TopicTabs({ stage }: { stage: GuideStage }) {
  const [active, setActive] = useState<TopicKey>("play");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const topic = TOPICS.find((t) => t.key === active)!;
  const [first, ...rest] = stage[active];
  const night = active === "sleep";

  function onKey(e: KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + TOPICS.length) % TOPICS.length;
    setActive(TOPICS[next].key);
    tabs.current[next]?.focus();
  }

  return (
    <section aria-labelledby="topics-title" className="np-enter flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-muted uppercase">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-chart-child" />
          What helps right now
        </p>
        <h2 id="topics-title" className="font-heading text-[clamp(1.5rem,3.6vw,2.1rem)] leading-tight font-semibold tracking-[-0.02em] text-ink">
          Small things that make a big difference
        </h2>
      </div>

      <div role="tablist" aria-label="Topics" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {TOPICS.map((t, i) => {
          const on = t.key === active;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`topic-tab-${t.key}`}
              aria-selected={on}
              aria-controls="topic-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`np-press flex min-h-[6.5rem] flex-col justify-between gap-3 rounded-[1.5rem] border-2 p-4 text-left transition-[background-color,border-color,box-shadow,transform] duration-300 ${
                on
                  ? `${t.fill} np-soft-shadow -translate-y-1 border-transparent`
                  : "border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-line-strong"
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                    on ? (t.key === "sleep" ? "bg-night-yellow text-night" : "bg-primary text-on-primary") : t.badge
                  }`}
                >
                  <Icon name={t.icon} className="h-5 w-5" />
                </span>
                {on && (
                  <span aria-hidden="true" className={`np-pop-in inline-flex ${t.key === "sleep" ? "text-night-yellow" : "text-primary-ink"}`}>
                    <Icon name="arrowRight" className="h-5 w-5 rotate-90" />
                  </span>
                )}
              </span>
              <span className="flex flex-col">
                <span className="font-heading text-lg leading-tight font-semibold">{t.label}</span>
                <span className={`text-xs font-semibold ${on ? t.muted : "text-muted"}`}>{stage[t.key].length} tips</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={`${stage.key}-${active}`}
        id="topic-panel"
        role="tabpanel"
        aria-labelledby={`topic-tab-${active}`}
        className={`np-grain relative isolate grid gap-5 overflow-hidden rounded-[2rem] p-5 sm:p-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start md:gap-7 ${topic.fill}`}
      >
        <div aria-hidden="true" className={`absolute inset-0 -z-10 ${night ? "np-dots-night" : "np-dots opacity-50"}`} />
        {night && (
          <span aria-hidden="true" className="absolute inset-0 -z-10">
            {[
              [46, 5],
              [62, 3],
              [79, 7],
              [95, 4],
              [97, 45],
              [96, 82],
            ].map(([x, y], i) => (
              <span
                key={i}
                className="np-loop-blink absolute h-1.5 w-1.5 rounded-full bg-night-yellow"
                style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 700}ms` }}
              />
            ))}
          </span>
        )}

        {/* Start here: the scene and the first tip, big. */}
        <div className="np-reveal flex flex-col gap-4">
          <div className="flex items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-heading text-3xl leading-none font-semibold">{topic.label}</span>
              <span className={`text-sm ${topic.muted}`}>{topic.intro}</span>
            </div>
            <span aria-hidden="true" className="np-loop-bob -mb-2 shrink-0 md:hidden">
              {topic.art()}
            </span>
          </div>
          <div className={`relative flex flex-col gap-3 rounded-[1.5rem] p-5 ${topic.card} np-soft-shadow`}>
            <span
              className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-[0.7rem] font-bold tracking-[0.14em] uppercase ${topic.stone}`}
            >
              <Icon name="sparkle" className="h-3.5 w-3.5" />
              Start here
            </span>
            <p
              className={`font-heading leading-snug font-semibold ${
                first.length > 110 ? "text-[1.05rem] sm:text-lg" : "text-[clamp(1.15rem,2.4vw,1.4rem)]"
              }`}
            >
              {first}
            </p>
            <span aria-hidden="true" className="np-loop-bob -mb-2 hidden self-end md:block">
              {topic.art()}
            </span>
          </div>
        </div>

        {/* The rest, as stepping stones along a dotted path. */}
        {rest.length > 0 && (
          <ol className="relative flex flex-col gap-3">
            <span aria-hidden="true" className={`absolute top-6 bottom-6 left-[1.2rem] border-l-2 border-dashed ${topic.path}`} />
            {rest.map((item, i) => (
              <li key={item} className="np-reveal relative flex items-start gap-3" style={{ animationDelay: `${120 + i * 70}ms` }}>
                <span
                  aria-hidden="true"
                  className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-base font-semibold tabular-nums ring-4 ${topic.stone} ${
                    night ? "ring-night" : active === "play" ? "ring-lime" : active === "feeding" ? "ring-pink-soft" : "ring-blue-soft"
                  }`}
                >
                  {i + 2}
                </span>
                <span className={`flex-1 rounded-[1.25rem] px-4 py-3 text-sm leading-relaxed ${topic.card}`}>{item}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
