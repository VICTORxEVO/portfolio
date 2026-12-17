"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
    ? "⌘K"
    : "Ctrl K";
}

function getServerSnapshot() {
  return "Ctrl K";
}

/** Command palette shortcut label: ⌘K on Apple devices, Ctrl K elsewhere. */
export function useShortcutLabel() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
