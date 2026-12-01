"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import type { Locale } from "../data/agri-catalog";

const STORAGE_KEY = "agri-locale";
const VALID_LOCALES: Locale[] = ["EN", "ID", "ZH"];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "EN",
  setLocale: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Locale {
  if (typeof window === "undefined") return "EN";
  const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
  return saved && VALID_LOCALES.includes(saved) ? saved : "EN";
}

function getServerSnapshot(): Locale {
  return "EN";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setLocale = (next: Locale) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
      listeners.forEach((cb) => cb());
    }
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
