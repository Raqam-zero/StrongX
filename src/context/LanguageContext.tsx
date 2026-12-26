"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Lang = "ar" | "en";

interface LanguageContextValue {
  lang: Lang;
  isAr: boolean;
  isRtl: boolean;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: <T>(ar: T, en: T) => T;
}

const STORAGE_KEY = "powergym_lang";
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((cb) => cb());
}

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

function getClientSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "ar";
}

function getServerSnapshot(): Lang {
  return "ar";
}

function applyDocumentLang(lang: Lang) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  isAr: true,
  isRtl: true,
  setLang: () => {},
  toggleLang: () => {},
  t: (ar) => ar,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    applyDocumentLang(lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    applyDocumentLang(next);
    notifyListeners();
  }, []);

  const toggleLang = useCallback(() => {
    const current = getClientSnapshot();
    const next: Lang = current === "ar" ? "en" : "ar";
    setLang(next);
  }, [setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isAr: lang === "ar",
      isRtl: lang === "ar",
      setLang,
      toggleLang,
      t: <T,>(ar: T, en: T): T => (lang === "ar" ? ar : en),
    }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
