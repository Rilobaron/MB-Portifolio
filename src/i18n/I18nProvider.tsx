import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getContent, type Language, type PortfolioContent } from "./translations";
import { site } from "@/data/site";

const STORAGE_KEY = "murilo-portfolio-language";

type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  content: PortfolioContent;
  whatsappHref: string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt-BR");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
    if (savedLanguage === "en" || savedLanguage === "pt-BR") setLanguageState(savedLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo(() => {
    const content = getContent(language);
    return {
      language,
      setLanguage: setLanguageState,
      content,
      whatsappHref:
        `https://wa.me/${site.whatsapp.numberDigits}?text=` +
        encodeURIComponent(content.contact.whatsappIntro),
    };
  }, [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
