"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "fr";

interface LocaleContextValue {
  locale: Locale;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function detectLocale(): Locale {
  if (typeof window === "undefined") return "en";

  try {
    const stored = localStorage.getItem("portfolio-locale");
    if (stored === "en" || stored === "fr") {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }

  const systemLang =
    navigator.language ||
    (Array.isArray(navigator.languages) ? navigator.languages[0] : "") ||
    "en";

  return systemLang.toLowerCase().startsWith("fr") ? "fr" : "en";
}

function getSnapshot(): Locale {
  return detectLocale();
}

function getServerSnapshot(): Locale {
  return "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem("portfolio-locale", next);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = next;
    listeners.forEach((listener) => listener());
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(getSnapshot() === "en" ? "fr" : "en");
  }, [setLocale]);

  return (
    <LocaleContext.Provider value={{ locale, toggleLocale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}
