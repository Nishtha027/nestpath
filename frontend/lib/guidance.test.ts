// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { ACT_EARLY, CALL_RIGHT_AWAY, completedMonths, GUIDE_STAGES, pastGuide, stageFor, stageIndex } from "./guidance.ts";

test("stages run from birth to 2 years with no gaps or overlaps", () => {
  assert.equal(GUIDE_STAGES[0].fromMonth, 0);
  assert.equal(GUIDE_STAGES.at(-1)!.toMonth, 24);
  for (let i = 1; i < GUIDE_STAGES.length; i++) {
    assert.equal(GUIDE_STAGES[i].fromMonth, GUIDE_STAGES[i - 1].toMonth, GUIDE_STAGES[i].key);
  }
  assert.equal(new Set(GUIDE_STAGES.map((s) => s.key)).size, GUIDE_STAGES.length);
});

test("the stage follows the baby's age, including the edges", () => {
  assert.equal(stageFor("2026-11-01", "2026-11-01").key, "0-2"); // born today
  assert.equal(stageFor("2026-12-20", "2026-11-01").key, "0-2"); // due date ahead
  assert.equal(stageFor("2026-07-18", "2026-11-29").key, "4-6"); // 4 months
  assert.equal(stageFor("2026-05-29", "2026-11-29").key, "6-9"); // exactly 6 months
  assert.equal(stageFor("2025-11-29", "2026-11-29").key, "12-15"); // first birthday
  assert.equal(stageFor("2024-01-01", "2026-11-29").key, "18-24"); // past 2: last stage
  assert.equal(pastGuide("2024-01-01", "2026-11-29"), true);
  assert.equal(pastGuide("2025-06-01", "2026-11-29"), false);
  assert.equal(stageIndex("6-9"), 3);
  assert.equal(completedMonths("2026-01-31", "2026-02-28"), 0); // not a month yet
  assert.equal(completedMonths("2026-01-31", "2026-03-31"), 2);
  assert.equal(stageFor("2026-09-30", "2026-11-29").key, "0-2"); // one day short of 2 months
});

test("every stage is complete and sourced from official pages", () => {
  const official = /^https:\/\/(www\.cdc\.gov|safetosleep\.nichd\.nih\.gov|www\.healthychildren\.org)\//;
  for (const s of GUIDE_STAGES) {
    for (const group of Object.values(s.milestones)) assert.ok(group.length > 0, `${s.key} milestones`);
    for (const list of [s.play, s.feeding, s.sleep, s.safety, s.callDoctor]) assert.ok(list.length > 0, s.key);
    assert.match(s.milestonesUrl, /^https:\/\/www\.cdc\.gov\/act-early\/milestones\//);
    assert.ok(s.sources.some((src) => src.url === s.milestonesUrl), `${s.key} cites its milestone page`);
    for (const src of s.sources) assert.match(src.url, official, `${s.key}: ${src.url}`);
  }
  assert.match(ACT_EARLY.source.url, official);
  assert.ok(CALL_RIGHT_AWAY.some((line) => line.includes("911")));
});

test("feeding guidance keeps the hard age rules", () => {
  const before = GUIDE_STAGES.filter((s) => s.toMonth <= 12);
  // Solids and honey/cow's milk rules appear before the first birthday...
  assert.ok(before.some((s) => s.feeding.some((f) => /no honey/.test(f) && /cow's milk/.test(f))));
  assert.ok(before.some((s) => s.feeding.some((f) => /about 6 months/.test(f))));
  // ...and cow's milk as a drink only appears from 12 months on.
  for (const s of before) assert.ok(!s.feeding.some((f) => /Whole cow's milk can start/.test(f)), s.key);
  // The newborn fever line carries the AAP threshold in both units.
  assert.ok(GUIDE_STAGES[0].callDoctor.some((c) => c.includes("100.4°F (38°C)")));
});

test("stage dates and the countdown", async () => {
  const { addMonthsISO, stageTiming } = await import("./guidance.ts");
  assert.equal(addMonthsISO("2026-07-18", 6), "2027-01-18");
  assert.equal(addMonthsISO("2026-01-31", 1), "2026-02-28");
  assert.equal(addMonthsISO("2025-11-15", 14), "2027-01-15");
  const stage = GUIDE_STAGES[stageIndex("4-6")];
  const now = stageTiming("2026-07-18", stage, "2026-11-29");
  assert.equal(now.starts, "2026-11-18");
  assert.equal(now.ends, "2027-01-18");
  assert.equal(now.daysUntil, 0);
  assert.equal(now.daysLeft, 50);
  assert.ok(now.fraction > 0.15 && now.fraction < 0.2);
  const ahead = stageTiming("2026-07-18", GUIDE_STAGES[stageIndex("6-9")], "2026-11-29");
  assert.equal(ahead.daysUntil, 50);
  assert.equal(ahead.fraction, 0);
});
