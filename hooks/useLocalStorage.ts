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

/* reading `localStorage` throws when the browser blocks site data, and writing
 * also throws when it is full */
const fallback = new Map<string, string>();

const read = (key: string) => {
  try {
    return fallback.get(key) ?? localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, item: string) => {
  try {
    localStorage.setItem(key, item);
    fallback.delete(key);
  } catch {
    fallback.set(key, item);
  }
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

/** `defaultValue` has to be stable. `serverValue` is used until hydration, when
 * the stored value is not known. */
export const useLocalStorage = <T>(
  key: string,
  defaultValue: T,
  serverValue = defaultValue
) => {
  const item = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => JSON.stringify(serverValue)
  );

  const value = useMemo(() => parse(item, defaultValue), [item, defaultValue]);

  const setValue = useCallback(
    (action: SetStateAction<T>) => {
      const next =
        action instanceof Function
          ? action(parse(read(key), defaultValue))
          : action;
      write(key, JSON.stringify(next));
      listeners.forEach((listener) => listener());
    },
    [key, defaultValue]
  );

  return [value, setValue] as const;
};
