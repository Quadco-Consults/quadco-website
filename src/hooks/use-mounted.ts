"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * SSR-safe mounted check.
 * Returns false during server rendering and hydration, then true on the client.
 *
 * Use this to guard browser-only APIs and prevent hydration mismatches.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
