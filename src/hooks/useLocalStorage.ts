"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * SSR-safe localStorage state. Renders with `initialValue` on the server and
 * on the first client pass, then syncs from storage in an effect.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(key);
    } catch {
      // Storage may be unavailable.
    }
    // Defer to a microtask so the first client render still matches the server.
    queueMicrotask(() => {
      if (stored !== null) {
        try {
          setValue(JSON.parse(stored) as T);
        } catch {
          // Ignore malformed storage.
        }
      }
      setHydrated(true);
    });
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Storage may be disabled; in-memory state still works.
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, update, hydrated];
}
