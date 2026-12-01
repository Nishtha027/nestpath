// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { APPEARANCE_SCRIPT, resolveTheme } from "./appearance.ts";

test("the theme is light unless dark is chosen (or the device is dark on 'match my device')", () => {
  assert.equal(resolveTheme(null, true), "light", "no choice yet: light, even on a dark device");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("purple", true), "light");
});

/** Runs the <head> script against a stand-in page and returns what it set. */
function runScript(stored: Record<string, string>, systemDark = false, storageThrows = false) {
  const attrs: Record<string, string> = {};
  const classes = new Set<string>();
  const document = {
    documentElement: {
      setAttribute: (k: string, v: string) => (attrs[k] = v),
      classList: { toggle: (c: string, on: boolean) => (on ? classes.add(c) : classes.delete(c)) },
    },
  };
  const localStorage = {
    getItem: (k: string) => {
      if (storageThrows) throw new Error("blocked");
      return stored[k] ?? null;
    },
  };
  const matchMedia = (q: string) => ({ matches: q.includes("dark") && systemDark });
  runInNewContext(APPEARANCE_SCRIPT, { document, localStorage, matchMedia });
  return { theme: attrs["data-theme"], calm: classes.has("np-calm") };
}

test("the first-paint script applies the stored theme and motion", () => {
  assert.deepEqual(runScript({}), { theme: "light", calm: false });
  assert.deepEqual(runScript({ "nestpath.theme": "dark" }), { theme: "dark", calm: false });
  assert.deepEqual(runScript({ "nestpath.theme": "system" }, true), { theme: "dark", calm: false });
  assert.deepEqual(runScript({ "nestpath.motion": "reduce" }), { theme: "light", calm: true });
  assert.deepEqual(runScript({}, true, true), { theme: "light", calm: false }, "blocked storage falls back to light");
});
