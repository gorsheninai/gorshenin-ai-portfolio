"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "ru" | "en";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const STORAGE_KEY = "gorshenin_lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ru",
  setLang: () => undefined,
  toggleLang: () => undefined,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get("lang");
      if (queryLang === "en" || queryLang === "ru") {
        setLangState(queryLang);
        window.localStorage.setItem(STORAGE_KEY, queryLang);
        return;
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ru") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors in restricted environments.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors.
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === "ru" ? "en" : "ru"));
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
