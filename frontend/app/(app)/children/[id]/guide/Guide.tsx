"use client";

import { useState } from "react";
import Link from "next/link";
import { ageLabel } from "@/lib/app-state";
import { todayISO } from "@/lib/dates";
import { prefersLessMotion } from "@/lib/preferences";
import {
  ACT_EARLY,
  CALL_RIGHT_AWAY,
  GUIDE_LAST_VERIFIED,
  GUIDE_STAGES,
  pastGuide,
  stageFor,
  stageIndex,
} from "@/lib/guidance";
import type { Child } from "@/lib/types";
import { LINK } from "@/lib/ui";
import { Disclosure } from "@/app/ui/Disclosure";
import { Icon } from "@/app/ui/Icon";
import { Message } from "@/app/ui/Message";
import { BearCub } from "@/app/ui/illustrations";
import { StagePoster } from "./StagePoster";
import { TryToday } from "./TryToday";
import { MilestoneChecklist } from "./MilestoneChecklist";
import { TopicTabs } from "./TopicTabs";

const CARD_TITLE = "font-heading text-[clamp(1.35rem,3vw,1.7rem)] leading-tight font-semibold tracking-[-0.01em]";

/** The Guide: a stage at a time, from CDC, NIH and AAP pages. Opens on the
 * child's own stage; the track and "Coming up" move between stages. */
export function Guide({ child }: { child: Child }) {
  const today = todayISO();
  const current = stageFor(child.birth_date, today);
  const currentIndex = stageIndex(current.key);
  const [index, setIndex] = useState(currentIndex);
  const stage = GUIDE_STAGES[index];
  const next = GUIDE_STAGES[index + 1];
  const name = child.name || "your baby";
  const Name = child.name || "Your baby";

  function select(i: number, scroll = false) {
    setIndex(i);
    if (scroll) {
      const smooth = !prefersLessMotion();
      window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    }
  }

  return (
    <div className="flex flex-col gap-7">
      <StagePoster
        stage={stage}
        index={index}
        currentIndex={currentIndex}
        name={Name}
        age={ageLabel(child.birth_date)}
        birthDate={child.birth_date}
        today={today}
        onSelect={(i) => select(i)}
      />

      {index === currentIndex && pastGuide(child.birth_date, today) && (
        <Message tone="info">This guide covers birth to 2 years, so it&apos;s showing the last stage.</Message>
      )}

      <TryToday key={`try-${stage.key}`} stage={stage} today={today} />

      <MilestoneChecklist key={`ms-${stage.key}`} stage={stage} childId={child.id} name={Name} />

      <TopicTabs stage={stage} />

      <div className="grid items-start gap-4 md:grid-cols-2">
        <section
          aria-labelledby="call-title"
          className="np-enter flex flex-col gap-4 rounded-[2rem] bg-warning-bg p-6 text-warning-ink sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-ink">
              <Icon name="phone" className="h-6 w-6" />
            </span>
            <h2 id="call-title" className={CARD_TITLE}>
              When to call the doctor
            </h2>
          </div>
          <ul className="flex flex-col gap-2.5 text-sm leading-relaxed">
            {[...stage.callDoctor, ...CALL_RIGHT_AWAY].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Icon name="alertTriangle" className="mt-0.5 h-4 w-4 shrink-0" />
                <span className={item.includes("911") ? "font-bold" : ""}>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="act-title" className="np-enter np-card relative isolate flex flex-col gap-4 overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-7">
          <div aria-hidden="true" className="absolute -top-3 -right-3 -z-10 opacity-90">
            <div className="np-loop-bob">
              <BearCub className="h-24 w-24" />
            </div>
          </div>
          <h2 id="act-title" className={`${CARD_TITLE} pr-20 text-ink`}>
            Worried? Act early.
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-ink">
            {ACT_EARLY.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-chart-child" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2">
            <Link
              href={`/children/${child.id}/appointments`}
              className="np-press np-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-on-primary hover:bg-primary-hover"
            >
              <Icon name="calendar" className="h-4 w-4" />
              Book a visit
            </Link>
            <Link
              href={`/children/${child.id}/vaccines`}
              className="np-press inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary px-5 text-sm font-bold text-primary-ink hover:bg-blue-soft"
            >
              <Icon name="shield" className="h-4 w-4" />
              Vaccines due
            </Link>
          </div>
        </section>
      </div>

      {next ? (
        <button
          type="button"
          onClick={() => select(index + 1, true)}
          className="np-enter np-lift np-cta group flex flex-col gap-4 rounded-[2rem] border-2 border-dashed border-line-strong bg-page p-6 text-left transition-colors hover:border-primary hover:bg-surface sm:flex-row sm:items-center sm:p-7"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
              {index < currentIndex ? "Back towards now" : "Coming up next"} · {next.label}
            </span>
            <span className={`${CARD_TITLE} text-ink`}>{next.focus}</span>
            <span className="mt-1 flex flex-wrap gap-1.5">
              {Object.values(next.milestones)
                .map((items) => items[0])
                .map((m) => (
                  <span key={m} className="rounded-full bg-neutral-bg px-3 py-1 text-xs font-semibold text-ink">
                    {m}
                  </span>
                ))}
            </span>
          </span>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-3 text-sm font-bold text-on-primary sm:self-center">
            Peek ahead
            <span className="np-nudge inline-flex">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </span>
        </button>
      ) : (
        <p className="rounded-[2rem] bg-neutral-bg p-6 text-sm text-ink">
          That&apos;s the guide up to 2 years. The CDC also has milestone checklists for 30 months to 5 years on its{" "}
          <a href={ACT_EARLY.source.url} target="_blank" rel="noreferrer" className={LINK}>
            milestones page
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-1 border-t border-line pt-4">
        <p className="text-sm text-muted">
          General information from the CDC, NIH and the American Academy of Pediatrics, not medical advice. Your pediatrician
          knows {name} best.
        </p>
        <Disclosure label="Sources">
          <ul className="mt-2 flex flex-col gap-1.5">
            {[...stage.sources, ACT_EARLY.source].map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer" className={LINK}>
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-muted">Checked against these pages on {GUIDE_LAST_VERIFIED}.</p>
        </Disclosure>
      </div>
    </div>
  );
}
