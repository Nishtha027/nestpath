import Link from "next/link";
import { todayISO } from "@/lib/dates";
import { stageFor } from "@/lib/guidance";
import type { Child } from "@/lib/types";
import { SECTION_TITLE } from "@/lib/ui";
import { Icon } from "../../ui/Icon";

/** Home's link to the Guide: the child's stage, its focus, and two of the
 * milestones most children reach by the end of it. */
export function GuideCard({ child }: { child: Child }) {
  const stage = stageFor(child.birth_date, todayISO());
  const preview = Object.values(stage.milestones)
    .map((items) => items[0])
    .slice(0, 3);
  return (
    <Link
      href={`/children/${child.id}/guide`}
      className="np-enter np-lift np-card np-cta group flex flex-col gap-4 rounded-[1.75rem] border border-line bg-surface p-5 transition-colors hover:bg-blue-soft sm:flex-row sm:items-center sm:gap-6 sm:p-6"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime text-ink"
      >
        <Icon name="book" className="h-7 w-7" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="text-xs font-bold tracking-[0.18em] text-muted uppercase">Guide · {stage.label}</span>
        <span className={SECTION_TITLE}>{stage.focus}</span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-muted">{stage.milestonesBy}:</span>
          {preview.map((p) => (
            <span key={p} className="inline-flex items-center gap-1 rounded-full border border-line bg-page px-2.5 py-1 font-semibold text-ink">
              <Icon name="check" className="h-3.5 w-3.5" />
              {p}
            </span>
          ))}
        </span>
      </span>
      <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-on-primary sm:self-center">
        Open the guide
        <span className="np-nudge inline-flex">
          <Icon name="arrowRight" className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}
