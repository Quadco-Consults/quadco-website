"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  let ticking = false;
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onChange();
        ticking = false;
      });
      ticking = true;
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}

/**
 * Tracks the current vertical scroll position of the window.
 * Used for navbar glass effects and scroll-dependent styling.
 */
export function useScrollPosition(): number {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY,
    () => 0
  );
}
