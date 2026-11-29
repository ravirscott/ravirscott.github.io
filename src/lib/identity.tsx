import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Bi, BiList, Lang } from "@/content/types";

type IdentityValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  s: (value: Bi) => string;
  l: (value: BiList) => string[];
  isHi: boolean;
};

const IdentityContext = createContext<IdentityValue | null>(null);

const STORAGE_KEY = "ravish-identity";

export function IdentityProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "hi" || stored === "en") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<IdentityValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "en" ? "hi" : "en"),
      s: (v: Bi) => v[lang],
      l: (v: BiList) => v[lang],
      isHi: lang === "hi",
    }),
    [lang, setLang],
  );

  return <IdentityContext.Provider value={value}>{children}</IdentityContext.Provider>;
}

export function useIdentity() {
  const ctx = useContext(IdentityContext);
  if (!ctx) throw new Error("useIdentity must be used inside IdentityProvider");
  return ctx;
}

/** Heading font class that follows the active identity. */
export function useHeadingFont() {
  const { isHi } = useIdentity();
  return isHi ? "font-hi-display" : "font-display";
}
