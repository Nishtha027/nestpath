"use client";

import { useState } from "react";
import type { GuideStage } from "@/lib/guidance";
import { Icon } from "@/app/ui/Icon";
import { Duckling } from "@/app/ui/illustrations";

/** One play idea at a time, as a lime sticker. The first pick changes with
 * the date, so there's something new to try each day. */
export function TryToday({ stage, today }: { stage: GuideStage; today: string }) {
  const seed = [...today].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  const [offset, setOffset] = useState(0);
  const ideas = stage.play;
  const index = (seed + offset) % ideas.length;

  return (
    <section
      aria-labelledby="try-title"
      className="np-enter np-grain np-soft-shadow relative isolate overflow-hidden rounded-[2rem] bg-lime p-6 text-ink sm:-rotate-1 sm:p-7"
    >
      <div aria-hidden="true" className="np-dots absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -right-3 -bottom-4 -z-10 hidden sm:block">
        <div className="np-loop-sway">
          <Duckling animated className="h-28 w-28" />
        </div>
      </div>
      <p id="try-title" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary-ink uppercase">
        <Icon name="sparkle" className="h-4 w-4" />
        Try this today
      </p>
      <p key={index} aria-live="polite" className="np-reveal mt-3 max-w-xl font-heading text-[clamp(1.3rem,3.2vw,1.75rem)] leading-snug font-semibold sm:pr-28">
        {ideas[index]}
      </p>
      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setOffset((o) => o + 1)}
          className="np-press np-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-on-primary hover:bg-primary-hover"
        >
          <Icon name="retry" className="h-4 w-4" />
          Another idea
        </button>
        <span className="text-sm font-semibold text-primary-ink tabular-nums">
          {index + 1} of {ideas.length}
        </span>
      </div>
    </section>
  );
}
