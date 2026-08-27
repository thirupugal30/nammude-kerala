import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import en from "../locales/en-IN/common.json";
import ml from "../locales/ml-IN/common.json";

export type Language = "en-IN" | "ml-IN";
type Dict = Record<string, string>;

const dictionaries: Record<Language, Dict> = { "en-IN": en, "ml-IN": ml };

interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(
    (localStorage.getItem("nk_lang") as Language) || "en-IN"
  );

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("nk_lang", lang);
    document.documentElement.lang = lang === "ml-IN" ? "ml" : "en";
  };

  const t = useMemo(() => {
    const dict = dictionaries[language];
    return (key: string) => dict[key] ?? dictionaries["en-IN"][key] ?? key;
  }, [language]);

  return <I18nContext.Provider value={{ language, setLanguage, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
