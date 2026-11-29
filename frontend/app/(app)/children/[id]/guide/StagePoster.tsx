"use client";

import type { CSSProperties } from "react";
import { GUIDE_STAGES, stageTiming, type GuideStage } from "@/lib/guidance";
import { BearCub, Bunny, Chick, Duckling } from "@/app/ui/illustrations";
import { Words } from "@/app/landing/Words";

type Vars = CSSProperties & Record<`--${string}`, string>;

const SHORT = ["0–2", "2–4", "4–6", "6–9", "9–12", "12–15", "15–18", "18–24"];

function niceDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function inWords(days: number) {
  if (days < 14) return `${days} day${days === 1 ? "" : "s"}`;
  if (days < 63) return `${Math.round(days / 7)} weeks`;
  return `${Math.round(days / 30.4)} months`;
}

/** A different character for each stage, so stepping through them feels
 * like turning pages. */
function StageArt({ index }: { index: number }) {
  const className = "h-32 w-32 sm:h-40 sm:w-40";
  switch (index % 4) {
    case 0:
      return <Chick animated className={className} />;
    case 1:
      return <Duckling animated className={className} />;
    case 2:
      return <Bunny animated className={className} />;
    default:
      return <BearCub happy className={className} />;
  }
}

/** The top of the Guide: the chosen stage as a forest poster, where the
 * child is in it, and a 0 to 24 month track to move between stages. */
export function StagePoster({
  stage,
  index,
  currentIndex,
  name,
  age,
  birthDate,
  today,
  onSelect,
}: {
  stage: GuideStage;
  index: number;
  currentIndex: number;
  name: string;
  age: string;
  birthDate: string;
  today: string;
  onSelect: (index: number) => void;
}) {
  const timing = stageTiming(birthDate, stage, today);
  const currentTiming = stageTiming(birthDate, GUIDE_STAGES[currentIndex], today);
  const isCurrent = index === currentIndex;
  const eyebrow = isCurrent ? `${name} · ${age}` : index > currentIndex ? `Coming up for ${name}` : `Earlier for ${name}`;
  const [first, ...rest] = stage.label.split(" to ");

  return (
    <section
      aria-labelledby="stage-title"
      className="np-enter np-night np-grain relative isolate overflow-hidden rounded-[2rem] bg-night text-on-night"
    >
      <div aria-hidden="true" className="np-dots-night absolute inset-0 -z-10" />
      <div aria-hidden="true" className="np-blob np-blob-lime np-loop-blob -top-40 -right-28 -z-10 h-96 w-96 opacity-25" />
      <div
        aria-hidden="true"
        className="np-blob np-blob-pink np-loop-blob np-loop-minor -bottom-40 -left-24 -z-10 h-80 w-80 opacity-15"
        style={{ animationDelay: "-6s" }}
      />

      <div className="grid items-center gap-4 px-6 pt-7 sm:grid-cols-[1fr_auto] sm:gap-8 sm:px-9 sm:pt-9">
        <div key={stage.key} className="flex min-w-0 flex-col gap-3">
          <p className="np-reveal text-xs font-bold tracking-[0.2em] text-night-muted uppercase">{eyebrow}</p>
          <h2
            id="stage-title"
            className="np-words-load font-heading text-[clamp(2.4rem,7vw,4.2rem)] leading-[0.92] font-semibold tracking-[-0.035em]"
            style={{ "--d": "30ms" } as Vars}
          >
            {rest.length ? (
              <>
                <Words text={first} wordClassName="text-night-yellow" /> <Words text={`to ${rest.join(" to ")}`} from={first.split(" ").length} />
              </>
            ) : (
              <Words text={stage.label} />
            )}
          </h2>
          <p className="np-reveal max-w-md text-lg leading-snug sm:text-xl" style={{ animationDelay: "120ms" }}>
            {stage.focus}
          </p>

          <div className="np-reveal mt-1 max-w-md" style={{ animationDelay: "200ms" }}>
            {isCurrent ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-bold text-night-yellow">
                    {timing.daysLeft > 0 ? `${inWords(timing.daysLeft)} until ${stage.milestonesBy.replace("By ", "")}` : "Right at the end of this stage"}
                  </span>
                  <span className="text-night-muted tabular-nums">{Math.round(timing.fraction * 100)}%</span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`How far ${name} is through this stage`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(timing.fraction * 100)}
                  className="h-2.5 overflow-hidden rounded-full bg-night-raised"
                >
                  <div className="h-full rounded-full bg-night-yellow" style={{ width: `${Math.max(4, timing.fraction * 100)}%` }} />
                </div>
              </div>
            ) : index > currentIndex ? (
              <p className="inline-flex rounded-full bg-night-raised px-4 py-2 text-sm font-bold text-night-yellow">
                Starts {niceDate(timing.starts)} · in {inWords(timing.daysUntil)}
              </p>
            ) : (
              <p className="inline-flex rounded-full bg-night-raised px-4 py-2 text-sm font-bold text-night-muted">
                Done on {niceDate(timing.ends)}
              </p>
            )}
          </div>
        </div>

        <div aria-hidden="true" className="relative hidden justify-self-center sm:block">
          <div key={stage.key} className="np-reveal-art">
            <div className="np-loop-bob">
              <StageArt index={index} />
            </div>
          </div>
          <span className="np-stamp absolute -top-2 -right-4 inline-flex h-16 w-16 flex-col items-center justify-center rounded-full bg-night-yellow text-night shadow-lg">
            <span className="text-[0.6rem] font-bold tracking-widest uppercase">Stage</span>
            <span className="font-heading text-xl leading-none font-semibold">
              {index + 1}/{GUIDE_STAGES.length}
            </span>
          </span>
        </div>
      </div>

      {/* The track: one segment per stage, filled up to where the child is. */}
      <nav aria-label="Stages from birth to 2 years" className="mt-7 border-t border-night-line px-3 pt-4 pb-3 sm:px-6">
        <ol className="grid grid-cols-8 gap-1 sm:gap-1.5">
          {GUIDE_STAGES.map((s, i) => {
            const selected = i === index;
            const fill = i < currentIndex ? 100 : i === currentIndex ? currentTiming.fraction * 100 : 0;
            return (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-pressed={selected}
                  aria-label={`${s.label}${i === currentIndex ? `, ${name} is here` : ""}`}
                  className={`group flex min-h-14 w-full flex-col items-stretch justify-start gap-2 rounded-xl px-0.5 pt-2.5 pb-1.5 transition-colors ${
                    selected ? "bg-night-raised" : "hover:bg-night-raised"
                  }`}
                >
                  <span className="relative block h-2 rounded-full bg-night-line">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-night-yellow" style={{ width: `${fill}%` }} />
                    {i === currentIndex && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${Math.min(92, Math.max(8, fill))}%` }}
                      >
                        <span className="np-pop-in block h-4 w-4 rounded-full border-[3px] border-night bg-night-yellow" />
                      </span>
                    )}
                  </span>
                  <span
                    className={`text-center text-[0.7rem] leading-tight font-bold tabular-nums sm:text-xs ${
                      selected ? "text-night-yellow" : "text-night-muted group-hover:text-on-night"
                    }`}
                  >
                    {SHORT[i]}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 flex items-center justify-between gap-3 px-1 text-xs text-night-muted">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border-2 border-night-yellow bg-night" />
            {name} is here
          </span>
          <span>months</span>
        </p>
      </nav>
    </section>
  );
}
