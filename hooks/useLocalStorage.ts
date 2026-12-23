import { SetStateAction, useCallback, useMemo, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

/* `storage` events only fire in the other tabs */
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const parse = <T>(item: string | null, defaultValue: T): T => {
  if (item === null) return defaultValue;
  try {
    return JSON.parse(item) as T;
  } catch (err) {
    console.warn(err);
    return defaultValue;
  }
};

export const useLocalStorage = <T>(key: string, defaultValue: T) => {
  const item = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null
  );

  const value = useMemo(() => parse(item, defaultValue), [item, defaultValue]);

  const setValue = useCallback(
    (action: SetStateAction<T>) => {
      const next =
        action instanceof Function
          ? action(parse(localStorage.getItem(key), defaultValue))
          : action;
      localStorage.setItem(key, JSON.stringify(next));
      listeners.forEach((listener) => listener());
    },
    [key, defaultValue]
  );

  return [value, setValue] as const;
};
