"use client";

import { useEffect, useRef } from "react";

/** Maps a lowercased `event.key` to the action it triggers. */
export type HotkeyMap = Record<string, (event: KeyboardEvent) => void>;

/** Inputs that swallow keystrokes as text; radios and buttons do not. */
const TEXT_ENTRY_TYPES = new Set([
  "text",
  "search",
  "url",
  "tel",
  "email",
  "password",
  "number",
  "date",
  "datetime-local",
  "month",
  "time",
  "week",
]);

const isTypingTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target instanceof HTMLInputElement) {
    return TEXT_ENTRY_TYPES.has(target.type);
  }
  return ["TEXTAREA", "SELECT"].includes(target.tagName);
};

/**
 * Binds document-level hotkeys, ignoring keystrokes aimed at form controls and
 * any combination using a modifier.
 */
export function useHotkeys(map: HotkeyMap, enabled = true) {
  const mapRef = useRef(map);

  useEffect(() => {
    mapRef.current = map;
  });

  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      const handler = mapRef.current[event.key.toLowerCase()];
      if (!handler) return;
      event.preventDefault();
      handler(event);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [enabled]);
}
