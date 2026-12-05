import { useSyncExternalStore } from "react";
import { play } from "../vendor/bencho/sounds";

// Interface sounds (Bencho) play only after a visitor's own click or key
// press, quietly, and can be switched off from the header. The choice is
// remembered between visits.
const KEY = "sound";
const listeners = new Set();
let enabled = (() => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
})();

export function setSoundEnabled(next) {
  enabled = next;
  try {
    localStorage.setItem(KEY, next ? "on" : "off");
  } catch {
    /* private mode: keep it for this visit only */
  }
  listeners.forEach((fn) => fn());
}

export function useSoundEnabled() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => enabled
  );
}

export function sfx(name, options = {}) {
  if (!enabled) return;
  try {
    play(name, { volume: 0.45, ...options });
  } catch {
    /* audio unavailable: stay silent */
  }
}
