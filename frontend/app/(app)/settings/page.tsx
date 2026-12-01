"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useAppState } from "@/lib/app-state";
import { usePref } from "@/lib/preferences";
import { useVolumeUnit } from "@/lib/volume-unit";
import { PageHeader } from "@/app/ui/PageHeader";
import { Icon } from "@/app/ui/Icon";
import { Chick } from "@/app/ui/illustrations";
import { InviteCode } from "./InviteCode";
import { ChildrenSettings } from "./ChildrenSettings";
import { SettingsCard, ThemePicker, Toggle } from "./Controls";

const JUMP = [
  { id: "children", label: "Children" },
  { id: "appearance", label: "Appearance" },
  { id: "units", label: "Units" },
  { id: "voice", label: "Voice" },
  { id: "family", label: "Family" },
];

export default function SettingsPage() {
  const { caregiver, logout } = useAuth();
  const { token, childList } = useAppState();
  const router = useRouter();
  const [theme, setTheme] = usePref("theme");
  const [motion, setMotion] = usePref("motion");
  const [voiceButton, setVoiceButton] = usePref("voiceButton");
  const [voiceSpeak, setVoiceSpeak] = usePref("voiceSpeak");
  const [unit, setUnit] = useVolumeUnit();
  const email = caregiver?.email ?? "";

  return (
    <section className="flex flex-col gap-6">
      <PageHeader title="Settings">Your children, how NestPath looks, and the little things.</PageHeader>

      {/* Who's signed in */}
      <section
        aria-label="Account"
        className="np-enter np-night np-grain relative isolate flex flex-col gap-5 overflow-hidden rounded-[2rem] bg-night p-6 text-on-night sm:flex-row sm:items-center sm:p-8"
      >
        <div aria-hidden="true" className="np-dots-night absolute inset-0 -z-10" />
        <div aria-hidden="true" className="np-blob np-blob-lime np-loop-blob -top-32 -right-24 -z-10 h-80 w-80 opacity-25" />
        <span
          aria-hidden="true"
          className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-night-yellow font-heading text-3xl font-semibold text-night"
        >
          {email.charAt(0).toUpperCase() || "?"}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-xs font-bold tracking-[0.2em] text-night-muted uppercase">Signed in as</p>
          <p className="truncate font-heading text-2xl font-semibold">{email}</p>
          <p className="text-sm text-night-muted">
            {childList.length === 1 ? "1 child" : `${childList.length} children`} in your family
            {caregiver?.isProvider ? " · provider account" : ""}
          </p>
        </div>
        <div aria-hidden="true" className="np-loop-bob hidden shrink-0 sm:block">
          <Chick animated className="h-20 w-20" />
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            router.replace("/login");
          }}
          className="np-press inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-night-line px-5 font-bold text-on-night hover:border-night-yellow hover:text-night-yellow sm:self-center"
        >
          <span className="inline-flex rotate-180">
            <Icon name="arrowRight" className="h-4 w-4" />
          </span>
          Log out
        </button>
      </section>

      <nav aria-label="Settings sections" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {JUMP.map((j) => (
          <a
            key={j.id}
            href={`#${j.id}`}
            className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-line-strong bg-surface px-4 text-sm font-bold text-ink hover:bg-blue-soft"
          >
            {j.label}
          </a>
        ))}
      </nav>

      <SettingsCard id="children" icon="heart" badge="bg-lime text-ink" title="Your children" blurb="Who NestPath is showing, and room for one more.">
        <ChildrenSettings />
      </SettingsCard>

      <SettingsCard id="appearance" icon="sparkle" badge="bg-night text-night-yellow" title="Appearance" blurb="Light, dark, and how much things move.">
        <ThemePicker value={theme} onChange={setTheme} />
        <Toggle
          label="Reduce motion"
          help="Turns off the floating characters, entrances and page transitions."
          on={motion === "reduce"}
          onChange={(on) => setMotion(on ? "reduce" : "full")}
        />
      </SettingsCard>

      <SettingsCard id="units" icon="bottle" badge="bg-pink-soft text-ink" title="Feeding units" blurb="How bottle and solid amounts are shown and typed.">
        <div role="radiogroup" aria-label="Volume unit" className="grid grid-cols-2 gap-2.5">
          {(
            [
              ["ml", "Millilitres", "120 ml"],
              ["oz", "Ounces", "4 oz"],
            ] as const
          ).map(([value, label, example]) => {
            const on = unit === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setUnit(value)}
                className={`np-press flex items-center gap-3 rounded-[1.25rem] border-2 p-4 text-left transition-colors ${
                  on ? "border-primary bg-blue-soft" : "border-line bg-page hover:border-line-strong"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-heading text-lg font-semibold ${
                    on ? "bg-primary text-on-primary" : "bg-neutral-bg text-ink"
                  }`}
                >
                  {value}
                </span>
                <span className="flex flex-col">
                  <span className="font-bold text-ink">{label}</span>
                  <span className="text-sm text-muted tabular-nums">e.g. {example}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted">Amounts are always saved the same way, so you can switch any time.</p>
      </SettingsCard>

      <SettingsCard id="voice" icon="mic" badge="bg-primary text-on-primary" title="Voice assistant" blurb="The mic that logs and answers by voice.">
        <Toggle
          label="Show the mic button"
          help="The round mic in the corner of every page."
          on={voiceButton === "on"}
          onChange={(on) => setVoiceButton(on ? "on" : "off")}
        />
        <Toggle
          label="Read answers aloud"
          help="Say back what was saved, or the answer to a question."
          on={voiceSpeak === "on"}
          onChange={(on) => setVoiceSpeak(on ? "on" : "off")}
        />
      </SettingsCard>

      <SettingsCard id="family" icon="share" badge="bg-blue-soft text-primary-ink" title="Invite family" blurb="Partner, grandparent or nanny: everyone logs to the same timeline.">
        <InviteCode token={token} />
      </SettingsCard>

      <p className="flex items-start gap-2 text-sm text-muted">
        <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
        Appearance, units and voice settings are saved on this device. Children and the invite code are shared with your family.
      </p>
    </section>
  );
}
