"use client";

import { useEffect } from "react";
import { applyAppearance } from "@/lib/preferences";

/** Keeps the theme in step with the device when Settings says "Match my
 * device" and the device switches between light and dark. The first paint
 * is handled by the script in app/layout.tsx. */
export function PreferenceSync() {
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyAppearance();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return null;
}
