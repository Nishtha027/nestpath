"use client";

import Link from "next/link";
import type { Answer, AppLink, Topic } from "@/lib/questions";
import { Icon, type IconName } from "@/app/ui/Icon";

// One look per topic: the tag on each card and the filter pill's icon.
// Text colors are the pairs tested in lib/contrast.ts.
export const TOPIC_LOOK: Record<Topic, { icon: IconName; tag: string }> = {
  Feeding: { icon: "bottle", tag: "bg-pink-soft text-ink" },
  Sleep: { icon: "moon", tag: "bg-night text-night-yellow" },
  Crying: { icon: "heart", tag: "bg-night-pink text-ink" },
  "Body and care": { icon: "droplet", tag: "bg-blue-soft text-primary-ink" },
  Health: { icon: "alertCircle", tag: "bg-warning-bg text-warning-ink" },
  Growing: { icon: "trendUp", tag: "bg-lime text-ink" },
  Safety: { icon: "shield", tag: "bg-neutral-bg text-ink" },
};

const LINKS: Record<AppLink, { label: string; icon: IconName; href: (childId: string | null) => string }> = {
  guide: { label: "Open the Guide", icon: "book", href: (id) => (id ? `/children/${id}/guide` : "/dashboard") },
  wellbeing: { label: "Go to Wellbeing", icon: "heart", href: () => "/wellbeing" },
  appointments: { label: "Book a visit", icon: "calendar", href: (id) => (id ? `/children/${id}/appointments` : "/dashboard") },
  log: { label: "Log it", icon: "plusCircle", href: (id) => (id ? `/children/${id}/log` : "/dashboard") },
  vaccines: { label: "See vaccines", icon: "shield", href: (id) => (id ? `/children/${id}/vaccines` : "/dashboard") },
  growth: { label: "Open Growth", icon: "trendUp", href: (id) => (id ? `/children/${id}/growth` : "/dashboard") },
};

/** One question: the question as a button, opening to the short answer,
 * the details, when to call the doctor, a next step in NestPath, and the
 * sources it came from. */
export function AnswerCard({
  answer,
  open,
  onToggle,
  fitsAge,
  childName,
  childId,
  index,
}: {
  answer: Answer;
  open: boolean;
  onToggle: () => void;
  fitsAge: boolean;
  childName: string;
  childId: string | null;
  index: number;
}) {
  const look = TOPIC_LOOK[answer.topic];
  const link = answer.link ? LINKS[answer.link] : null;
  const panelId = `answer-${answer.id}`;

  return (
    <li
      id={`q-${answer.id}`}
      className={`np-reveal scroll-mt-40 overflow-hidden rounded-[1.75rem] border-2 transition-colors ${
        open ? "np-soft-shadow border-primary bg-surface" : "border-line bg-surface hover:border-line-strong"
      }`}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start gap-4 p-4 text-left sm:p-5"
        >
          <span aria-hidden="true" className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${look.tag}`}>
            <Icon name={look.icon} className="h-5 w-5" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
              <span className="text-muted">{answer.topic}</span>
              {fitsAge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2 py-0.5 text-ink">
                  <Icon name="sparkle" className="h-3 w-3" />
                  Fits {childName}&apos;s age
                </span>
              )}
            </span>
            <span className="font-heading text-[1.1rem] leading-snug font-semibold text-ink sm:text-xl">{answer.question}</span>
          </span>
          <span
            aria-hidden="true"
            className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
              open ? "bg-primary text-on-primary" : "bg-neutral-bg text-ink"
            }`}
          >
            <Icon name="chevronDown" className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </h3>

      {open && (
        <div id={panelId} className="flex flex-col gap-4 px-4 pb-5 sm:px-5 sm:pb-6">
          <div className="np-reveal np-grain relative isolate overflow-hidden rounded-[1.4rem] bg-lime p-4 text-ink sm:p-5">
            <p className="mb-1.5 inline-flex items-center gap-1.5 text-[0.7rem] font-bold tracking-[0.18em] text-primary-ink uppercase">
              <Icon name="sparkle" className="h-3.5 w-3.5" />
              The short answer
            </p>
            <p className="font-heading text-[1.05rem] leading-snug font-semibold sm:text-lg">{answer.short}</p>
          </div>

          <ul className="np-reveal flex flex-col gap-2.5 px-1" style={{ animationDelay: "80ms" }}>
            {answer.details.map((d) => (
              <li key={d} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                <span aria-hidden="true" className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-soft text-primary-ink">
                  <Icon name="check" className="h-3 w-3" />
                </span>
                {d}
              </li>
            ))}
          </ul>

          {answer.callDoctor && (
            <div className="np-reveal rounded-[1.4rem] bg-warning-bg p-4 text-warning-ink" style={{ animationDelay: "140ms" }}>
              <p className="mb-2 inline-flex items-center gap-2 font-heading text-base font-semibold">
                <Icon name="phone" className="h-4 w-4" />
                Call the doctor if
              </p>
              <ul className="flex flex-col gap-1.5 text-sm leading-relaxed">
                {answer.callDoctor.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <Icon name="alertTriangle" className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className={c.includes("911") ? "font-bold" : ""}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="np-reveal flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3" style={{ animationDelay: "180ms" }}>
            <p className="min-w-0 flex-1 text-xs text-muted">
              From:{" "}
              {answer.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && " · "}
                  <a href={s.url} target="_blank" rel="noreferrer" className="font-semibold text-primary-ink underline decoration-lime decoration-2 underline-offset-2 hover:decoration-primary">
                    {s.label}
                  </a>
                </span>
              ))}
            </p>
            {link && (
              <Link
                href={link.href(childId)}
                className="np-press np-cta inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-on-primary hover:bg-primary-hover"
              >
                <Icon name={link.icon} className="h-4 w-4" />
                {link.label}
              </Link>
            )}
          </div>
        </div>
      )}
    </li>
  );
}
