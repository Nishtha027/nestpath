"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { apiFetch, ApiError } from "@/lib/api";
import { ageLabel, useAppState } from "@/lib/app-state";
import { todayISO } from "@/lib/dates";
import type { Child } from "@/lib/types";
import { Icon } from "@/app/ui/Icon";
import { Message } from "@/app/ui/Message";

const INPUT =
  "min-h-12 w-full rounded-2xl border-2 border-line-strong bg-surface px-4 text-base text-ink transition-colors placeholder:text-muted hover:border-primary focus:border-primary";
const LABEL = "text-xs font-bold tracking-[0.14em] text-ink uppercase";

// One color per child, so siblings are easy to tell apart.
const AVATARS = ["bg-lime", "bg-night-pink", "bg-blue-soft", "bg-pink-soft"];

function sexLabel(sex: Child["sex"]) {
  return sex === "female" ? "Girl" : sex === "male" ? "Boy" : null;
}

/** Every child in the family, which one NestPath is showing, and a form to
 * add another (the same basics as the setup page). */
export function ChildrenSettings() {
  const { token, childList, selectedChild, selectChild, addChild } = useAppState();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [sex, setSex] = useState<"female" | "male" | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!sex) {
      setError("Choose Girl or Boy. It picks the right WHO growth chart.");
      return;
    }
    setSaving(true);
    try {
      const child = await apiFetch<Child>("/children", {
        token,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), birth_date: birthDate, sex }),
      });
      addChild(child);
      selectChild(child.id);
      setAdded(child.name || "Your baby");
      setName("");
      setBirthDate("");
      setSex(null);
      setAdding(false);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't add the child. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {added && (
        <Message tone="success">
          {added} is added and selected. Switch between children from the top bar, or here.
        </Message>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {childList.map((child, i) => {
          const current = child.id === selectedChild?.id;
          const sexText = sexLabel(child.sex);
          return (
            <li
              key={child.id}
              className={`flex flex-col gap-3 rounded-[1.5rem] border-2 p-4 transition-colors ${
                current ? "border-primary bg-blue-soft" : "border-line bg-page"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-xl font-semibold text-ink ${AVATARS[i % AVATARS.length]}`}
                >
                  {(child.name || "?").charAt(0).toUpperCase()}
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-heading text-lg font-semibold text-ink">{child.name || "Unnamed child"}</span>
                  <span className="text-sm text-muted tabular-nums">
                    {ageLabel(child.birth_date)} · born {child.birth_date}
                  </span>
                </div>
                {current && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-on-primary">
                    <Icon name="check" className="h-3 w-3" />
                    Showing
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {sexText && <span className="rounded-full bg-neutral-bg px-3 py-1 text-xs font-bold text-ink">{sexText}</span>}
                <span className="flex-1" />
                {!current && (
                  <button
                    type="button"
                    onClick={() => selectChild(child.id)}
                    className="np-press inline-flex min-h-10 items-center rounded-full border-2 border-primary px-3.5 text-sm font-bold text-primary-ink hover:bg-blue-soft"
                  >
                    Show {child.name || "this child"}
                  </button>
                )}
                <Link
                  href={`/children/${child.id}/growth`}
                  onClick={() => selectChild(child.id)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-primary-ink hover:bg-blue-soft"
                >
                  <Icon name="trendUp" className="h-4 w-4" />
                  Growth
                </Link>
              </div>
            </li>
          );
        })}

        {!adding && (
          <li>
            <button
              type="button"
              onClick={() => {
                setAdding(true);
                setAdded(null);
              }}
              className="np-press group flex h-full min-h-[8.5rem] w-full flex-col items-center justify-center gap-2 rounded-[1.5rem] border-2 border-dashed border-line-strong bg-page p-4 text-ink transition-colors hover:border-primary hover:bg-surface"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary">
                <Icon name="plus" className="h-6 w-6" />
              </span>
              <span className="font-heading text-lg font-semibold">Add another child</span>
              <span className="text-sm text-muted">Twins, a new sibling, a grandchild</span>
            </button>
          </li>
        )}
      </ul>

      {adding && (
        <form onSubmit={onSubmit} className="np-enter flex flex-col gap-4 rounded-[1.5rem] border-2 border-primary bg-page p-4 sm:p-5">
          <p className="font-heading text-lg font-semibold text-ink">Add a child</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="add-name" className={LABEL}>
                Name
              </label>
              <input id="add-name" type="text" autoComplete="off" required value={name} onChange={(e) => setName(e.target.value)} className={INPUT} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="add-born" className={LABEL}>
                Born on
              </label>
              <input id="add-born" type="date" required max={todayISO()} value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className={INPUT} />
            </div>
          </div>
          <fieldset className="flex flex-col gap-2">
            <legend className={`${LABEL} mb-2`}>Gender</legend>
            <div className="grid grid-cols-2 gap-2 rounded-full border border-line bg-neutral-bg p-1">
              {(["female", "male"] as const).map((option) => {
                const on = sex === option;
                return (
                  <label
                    key={option}
                    className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${
                      on ? "bg-primary text-on-primary" : "text-ink hover:text-primary-ink"
                    }`}
                  >
                    <input type="radio" name="add-sex" value={option} checked={on} onChange={() => setSex(option)} className="sr-only" />
                    {on && <Icon name="check" className="h-4 w-4" />}
                    {option === "female" ? "Girl" : "Boy"}
                  </label>
                );
              })}
            </div>
          </fieldset>
          {error && <Message tone="error">{error}</Message>}
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={saving}
              className="np-press np-cta inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-on-primary hover:bg-primary-hover disabled:opacity-70"
            >
              <Icon name="plus" className="h-4 w-4" />
              {saving ? "Adding..." : "Add child"}
            </button>
            <button
              type="button"
              onClick={() => {
                setAdding(false);
                setError(null);
              }}
              className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-bold text-ink hover:bg-neutral-bg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
