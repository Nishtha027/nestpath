// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { ANSWERS, TOPICS, answerById, popularFor, searchAnswers } from "./questions.ts";

const top = (q: string, age?: number) => searchAnswers(q, age)[0]?.id;

test("every answer is complete, unique and sourced from official pages", () => {
  // Official guidance, plus the checked support lines (lib/support-resources.ts).
  const official = /^https:\/\/(www\.cdc\.gov|safetosleep\.nichd\.nih\.gov|www\.healthychildren\.org|mchb\.hrsa\.gov|988lifeline\.org)\//;
  assert.equal(new Set(ANSWERS.map((a) => a.id)).size, ANSWERS.length);
  assert.equal(new Set(ANSWERS.map((a) => a.question)).size, ANSWERS.length);
  for (const a of ANSWERS) {
    assert.ok(TOPICS.includes(a.topic), a.id);
    assert.ok(a.question.endsWith("?"), a.id);
    assert.ok(a.short.length > 20 && a.details.length > 0, a.id);
    assert.ok(a.ages[0] < a.ages[1] && a.ages[0] >= 0 && a.ages[1] <= 24, a.id);
    assert.ok(a.sources.length > 0, a.id);
    for (const s of a.sources) assert.match(s.url, official, `${a.id}: ${s.url}`);
  }
  for (const topic of TOPICS) assert.ok(ANSWERS.some((a) => a.topic === topic), topic);
});

test("everyday wording finds the right answer", () => {
  assert.equal(top("when can she have peanut butter"), "allergens");
  assert.equal(top("my baby's poop is green"), "poop-colors");
  assert.equal(top("he won't stop crying"), "crying-colic");
  assert.equal(top("baby keeps throwing up after feeds"), "spit-up");
  assert.equal(top("how many ounces of formula"), "formula-amount");
  assert.equal(top("is 100.4 a fever"), "fever");
  assert.equal(top("yellow skin and eyes"), "jaundice");
  assert.equal(top("flaky scalp"), "cradle-cap");
  assert.equal(top("rolling over in her sleep"), "rolling-in-sleep");
  assert.equal(top("how long can pumped milk stay in the fridge"), "breast-milk-storage");
  assert.equal(top("amber teething necklace"), "teething");
  assert.equal(top("can she watch youtube"), "screens");
  assert.equal(top("I'm so overwhelmed"), "overwhelmed");
  assert.equal(top("when to start solids"), "solids-when");
  assert.equal(top("which way should the car seat face"), "car-seat");
});

test("nothing comes back for an unrelated question or an empty one", () => {
  assert.deepEqual(searchAnswers("what's the weather in Paris"), []);
  assert.deepEqual(searchAnswers("what's the weather in Paris", 4), [], "the age bonus can't rescue a non-match");
  assert.deepEqual(searchAnswers("   "), []);
  assert.deepEqual(searchAnswers("is it"), []);
});

test("suggestions fit the child's age", () => {
  const newborn = popularFor(0);
  assert.ok(newborn.length > 0 && newborn.every((a) => a.ages[0] <= 0 && 0 < a.ages[1]));
  assert.ok(newborn.some((a) => a.id === "cord-stump"));
  const toddler = popularFor(15);
  assert.ok(toddler.every((a) => a.ages[0] <= 15 && 15 < a.ages[1]));
  assert.ok(!toddler.some((a) => a.id === "cord-stump"));
  assert.equal(answerById("fever")?.topic, "Health");
});

test("the fever answer keeps the AAP thresholds", () => {
  const fever = answerById("fever")!;
  assert.match(fever.short, /100\.4°F \(38°C\)/);
  assert.ok(fever.callDoctor?.some((c) => c.includes("911")));
});
