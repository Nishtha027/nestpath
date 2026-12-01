"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MOTION_KEY, THEME_KEY, resolveTheme, type MotionChoice, type ThemeChoice } from "./appearance";

// Settings kept per browser (localStorage), like the ml/oz choice in
// lib/volume-unit.ts: how NestPath looks and how the voice assistant
// behaves on this device. They aren't shared with the family. When storage
// is blocked, a choice still holds for the open page.

export type Prefs = {
  theme: ThemeChoice;
  motion: MotionChoice;
  voiceButton: "on" | "off";
  voiceSpeak: "on" | "off";
};

const DEFAULTS: Prefs = { theme: "light", motion: "full", voiceButton: "on", voiceSpeak: "on" };
const ALLOWED: { [K in keyof Prefs]: readonly Prefs[K][] } = {
  theme: ["light", "dark", "system"],
  motion: ["full", "reduce"],
  voiceButton: ["on", "off"],
  voiceSpeak: ["on", "off"],
};
const KEYS: { [K in keyof Prefs]: string } = {
  theme: THEME_KEY,
  motion: MOTION_KEY,
  voiceButton: "nestpath.voiceButton",
  voiceSpeak: "nestpath.voiceSpeak",
};

const memory: Partial<Prefs> = {};
const listeners = new Set<() => void>();

export function readPref<K extends keyof Prefs>(key: K): Prefs[K] {
  try {
    const stored = localStorage.getItem(KEYS[key]);
    if (stored !== null && (ALLOWED[key] as readonly string[]).includes(stored)) return stored as Prefs[K];
  } catch {
    // storage blocked: fall back to this page's choice
  }
  return (memory[key] as Prefs[K] | undefined) ?? DEFAULTS[key];
}

/** Puts the stored theme and motion choice on <html> (data-theme, np-calm). */
export function applyAppearance() {
  const html = document.documentElement;
  const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
  html.setAttribute("data-theme", resolveTheme(readPref("theme"), systemDark));
  html.classList.toggle("np-calm", readPref("motion") === "reduce");
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  memory[key] = value;
  try {
    localStorage.setItem(KEYS[key], value);
  } catch {
    // kept in memory for this page
  }
  if (key === "theme" || key === "motion") applyAppearance();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key && Object.values(KEYS).includes(e.key)) {
      applyAppearance();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** One setting and its setter, kept in step across the page (and other tabs). */
export function usePref<K extends keyof Prefs>(key: K): [Prefs[K], (value: Prefs[K]) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => readPref(key),
    () => DEFAULTS[key]
  );
  const set = useCallback((next: Prefs[K]) => setPref(key, next), [key]);
  return [value, set];
}

/** True when animations should stay still: the device asks for less
 * motion, or Settings > Reduce motion is on. */
export function prefersLessMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("np-calm");
}
