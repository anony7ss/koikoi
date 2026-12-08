"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations, type Dictionary, type Locale } from "@/i18n/translations";

type LocaleCtx = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
};

const STORAGE = "kaiso:lang:v1";
const Ctx = createContext<LocaleCtx>({
  locale: "pt",
  setLocale: () => {},
  t: translations.pt,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE);
      if (saved === "pt" || saved === "en" || saved === "ja") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(saved);
        document.documentElement.lang = translations[saved].langAttr;
      }
    } catch {}
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = translations[next].langAttr;
    try { localStorage.setItem(STORAGE, next); } catch {}
    window.dispatchEvent(new CustomEvent("kaiso:lang", { detail: next }));
  }, []);

  const value = useMemo<LocaleCtx>(
    () => ({ locale, setLocale, t: translations[locale] }),
    [locale, setLocale],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale() {
  return useContext(Ctx);
}
