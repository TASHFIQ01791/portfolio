/**
 * Tiny localStorage-backed store for useSyncExternalStore.
 * - Server snapshot is always the fallback, so hydration never mismatches.
 * - Works even if localStorage is blocked (keeps the value in memory).
 */
export function createPreferenceStore<T extends string>(opts: {
  key: string;
  values: readonly T[];
  fallback: T;
  apply: (value: T) => void;
}) {
  const listeners = new Set<() => void>();
  let current: T | null = null;

  const read = (): T => {
    try {
      const raw = window.localStorage.getItem(opts.key);
      return (opts.values as readonly string[]).includes(raw ?? "")
        ? (raw as T)
        : opts.fallback;
    } catch {
      return opts.fallback;
    }
  };

  const getSnapshot = (): T => current ?? read();
  const getServerSnapshot = (): T => opts.fallback;

  const subscribe = (callback: () => void) => {
    listeners.add(callback);
    const onStorage = (e: StorageEvent) => {
      if (e.key === opts.key) {
        current = null;
        callback();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", onStorage);
    };
  };

  const set = (value: T) => {
    current = value;
    try {
      window.localStorage.setItem(opts.key, value);
    } catch {
      /* storage blocked: keep in memory only */
    }
    opts.apply(value);
    listeners.forEach((l) => l());
  };

  return { getSnapshot, getServerSnapshot, subscribe, set };
}