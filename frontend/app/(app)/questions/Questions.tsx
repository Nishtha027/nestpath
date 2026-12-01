"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAppState } from "@/lib/app-state";
import { completedMonths } from "@/lib/guidance";
import { todayISO } from "@/lib/dates";
import { prefersLessMotion } from "@/lib/preferences";
import { ANSWERS, ANSWERS_LAST_VERIFIED, TOPICS, popularFor, searchAnswers, type Topic } from "@/lib/questions";
import { Icon } from "@/app/ui/Icon";
import { BearCub, Chick } from "@/app/ui/illustrations";
import { AnswerCard, TOPIC_LOOK } from "./AnswerCard";

/** Keep ?q= and ?open= in the address, so a voice question or a shared
 * link lands on the same answers. */
function syncUrl(q: string, open: string | null) {
  const params = new URLSearchParams();
  if (q.trim()) params.set("q", q.trim());
  if (open) params.set("open", open);
  const qs = params.toString();
  window.history.replaceState(null, "", qs ? `/questions?${qs}` : "/questions");
}

export function Questions() {
  const params = useSearchParams();
  const { selectedChild } = useAppState();
  const age = selectedChild ? completedMonths(selectedChild.birth_date, todayISO()) : undefined;
  const name = selectedChild?.name || "your baby";

  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [topic, setTopic] = useState<Topic | "all">("all");
  const [open, setOpen] = useState<string | null>(() => params.get("open"));
  const input = useRef<HTMLInputElement>(null);

  // Arriving with ?open= (from voice): bring that answer into view.
  useEffect(() => {
    const id = params.get("open");
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(`q-${id}`)?.scrollIntoView({ block: "start" }), 400);
    return () => window.clearTimeout(timer);
  }, [params]);

  const searching = query.trim().length > 0;
  const results = useMemo(() => {
    const list = searching ? searchAnswers(query, age) : ANSWERS;
    return topic === "all" ? list : list.filter((a) => a.topic === topic);
  }, [query, age, topic, searching]);
  const suggestions = age === undefined ? ANSWERS.slice(0, 5) : popularFor(age, 5);

  function ask(text: string) {
    setQuery(text);
    setTopic("all");
    const best = searchAnswers(text, age)[0];
    setOpen(best?.id ?? null);
    syncUrl(text, best?.id ?? null);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Read the box itself: a submit right after typing can beat the state update.
    ask(input.current?.value ?? query);
    document.getElementById("answers")?.scrollIntoView({ behavior: prefersLessMotion() ? "auto" : "smooth", block: "start" });
  }

  function toggle(id: string) {
    const next = open === id ? null : id;
    setOpen(next);
    syncUrl(query, next);
  }

  const counts = (t: Topic) => (searching ? searchAnswers(query, age) : ANSWERS).filter((a) => a.topic === t).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Ask */}
      <section
        aria-labelledby="ask-title"
        className="np-enter np-night np-grain relative isolate overflow-hidden rounded-[2rem] bg-night px-5 pt-7 pb-6 text-on-night sm:px-9 sm:pt-9 sm:pb-8"
      >
        <div aria-hidden="true" className="np-dots-night absolute inset-0 -z-10" />
        <div aria-hidden="true" className="np-blob np-blob-lime np-loop-blob -top-40 -right-24 -z-10 h-96 w-96 opacity-25" />
        <div aria-hidden="true" className="np-blob np-blob-pink np-loop-blob np-loop-minor -bottom-44 -left-28 -z-10 h-80 w-80 opacity-15" style={{ animationDelay: "-5s" }} />

        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-night-muted uppercase">
              <Icon name="sparkle" className="h-4 w-4 text-night-yellow" />
              Ask NestPath
            </p>
            <h2 id="ask-title" className="font-heading text-[clamp(2.1rem,6vw,3.6rem)] leading-[0.95] font-semibold tracking-[-0.035em]">
              What&apos;s on <span className="text-night-yellow">your mind?</span>
            </h2>
            <p className="max-w-md text-base text-night-muted">
              Quick, checked answers to everyday baby questions, from the CDC, NIH and the American Academy of Pediatrics.
            </p>
          </div>
          <div aria-hidden="true" className="relative hidden shrink-0 sm:block">
            <span className="np-stamp absolute -top-3 -left-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-night-yellow font-heading text-2xl font-semibold text-night">
              ?
            </span>
            <div className="np-loop-bob">
              <Chick animated className="h-28 w-28 lg:h-32 lg:w-32" />
            </div>
          </div>
        </div>

        <form role="search" onSubmit={onSubmit} className="mt-6 flex items-center gap-2 rounded-full bg-surface p-1.5 pl-5 text-ink shadow-lg focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-night-yellow">
          <Icon name="search" className="h-5 w-5 shrink-0 text-muted" />
          <label htmlFor="ask-input" className="sr-only">
            Search questions
          </label>
          <input
            ref={input}
            id="ask-input"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setTopic("all");
              syncUrl(e.target.value, open);
            }}
            placeholder={`e.g. Is it normal ${name === "your baby" ? "she" : name} spits up?`}
            className="min-h-12 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
          />
          {searching && (
            <button
              type="button"
              aria-label="Clear"
              onClick={() => {
                setQuery("");
                setOpen(null);
                syncUrl("", null);
                input.current?.focus();
              }}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted hover:bg-neutral-bg hover:text-ink"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          )}
          <button
            type="submit"
            className="np-press np-cta inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-on-primary hover:bg-primary-hover"
          >
            Ask
            <span className="np-nudge inline-flex">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </button>
        </form>

        <div className="mt-5 flex flex-col gap-2.5">
          <p className="text-xs font-bold tracking-[0.16em] text-night-muted uppercase">
            {age === undefined ? "Parents often ask" : `Parents often ask at ${name === "your baby" ? "this age" : `${name}'s age`}`}
          </p>
          <ul className="flex flex-wrap gap-2">
            {suggestions.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => ask(a.question)}
                  className="np-press inline-flex min-h-10 items-center rounded-full border border-night-line bg-night-raised px-3.5 text-left text-sm font-semibold text-on-night transition-colors hover:border-night-yellow hover:text-night-yellow"
                >
                  {a.question}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Topics */}
      <div role="group" aria-label="Topics" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["all", ...TOPICS] as const).map((t) => {
          const on = topic === t;
          const count = t === "all" ? (searching ? searchAnswers(query, age).length : ANSWERS.length) : counts(t);
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => setTopic(t)}
              disabled={count === 0 && !on}
              className={`np-press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition-colors disabled:opacity-40 ${
                on ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-surface text-ink hover:bg-blue-soft"
              }`}
            >
              {t !== "all" && <Icon name={TOPIC_LOOK[t].icon} className="h-4 w-4" />}
              {t === "all" ? "All" : t}
              <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${on ? "bg-on-primary text-primary" : "bg-neutral-bg text-ink"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Answers */}
      <section id="answers" aria-labelledby="answers-title" className="flex scroll-mt-40 flex-col gap-3">
        <h2 id="answers-title" className="font-heading text-xl font-semibold text-ink" aria-live="polite">
          {searching
            ? results.length
              ? `${results.length} answer${results.length === 1 ? "" : "s"} for “${query.trim()}”`
              : `Nothing checked for “${query.trim()}” yet`
            : topic === "all"
              ? `All ${ANSWERS.length} questions`
              : topic}
        </h2>

        {results.length > 0 ? (
          <ul key={`${query}-${topic}`} className="flex flex-col gap-3">
            {results.map((a, i) => (
              <AnswerCard
                key={a.id}
                answer={a}
                index={i}
                open={open === a.id}
                onToggle={() => toggle(a.id)}
                fitsAge={age !== undefined && age >= a.ages[0] && age < a.ages[1]}
                childName={name === "your baby" ? "your baby" : name}
                childId={selectedChild?.id ?? null}
              />
            ))}
          </ul>
        ) : (
          <div className="np-enter relative isolate flex flex-col gap-4 overflow-hidden rounded-[2rem] border-2 border-dashed border-line-strong bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <span aria-hidden="true" className="np-loop-bob shrink-0 self-center">
              <BearCub className="h-24 w-24" />
            </span>
            <div className="flex flex-col gap-3">
              <p className="font-heading text-xl font-semibold text-ink">We don&apos;t have a checked answer for that one yet.</p>
              <p className="text-sm text-muted">
                Try other words (like &ldquo;poop&rdquo;, &ldquo;fever&rdquo; or &ldquo;sleep&rdquo;), browse a topic above, or ask your pediatrician.
                NestPath only shows answers taken from official guidance, so some questions aren&apos;t covered.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    syncUrl("", null);
                  }}
                  className="np-press inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary px-4 text-sm font-bold text-primary-ink hover:bg-blue-soft"
                >
                  <Icon name="list" className="h-4 w-4" />
                  See all questions
                </button>
                {selectedChild && (
                  <Link
                    href={`/children/${selectedChild.id}/appointments`}
                    className="np-press np-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-on-primary hover:bg-primary-hover"
                  >
                    <Icon name="calendar" className="h-4 w-4" />
                    Book a visit
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="flex flex-col gap-3">
        <p className="flex items-start gap-2.5 rounded-2xl bg-warning-bg px-4 py-3 text-sm font-semibold text-warning-ink">
          <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0" />
          If you think it&apos;s an emergency, call 911. For a baby 3 months or younger, a fever of 100.4°F (38°C) or higher means calling your pediatrician right away.
        </p>
        <p className="text-sm text-muted">
          General information, not medical advice. Each answer links to the CDC, NIH or AAP page it comes from; checked on {ANSWERS_LAST_VERIFIED}.
          {" "}Your pediatrician knows your baby best.
        </p>
      </div>
    </div>
  );
}
