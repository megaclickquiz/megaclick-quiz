"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { SupportedLanguage } from "@/lib/privacyConsent";

type LanguageContextValue = {
  language: SupportedLanguage;
  changeLanguage: (lang: SupportedLanguage) => void;
};

const LanguageContext =
  createContext<LanguageContextValue | null>(null);

const supportedLanguages: SupportedLanguage[] = [
  "he",
  "en",
  "es",
  "fr",
  "de",
  "ar",
  "zh",
  "ja",
  "ko",
  "pt",
  "it",
  "ru",
  "hi",
  "tr",
  "nl",
  "pl",
  "sv",
  "da",
  "no",
  "th"
];

export function LanguageProvider({
  children
}: {
  children: ReactNode;
}) {

  const [language, setLanguage] =
    useState<SupportedLanguage>("en");

  useEffect(() => {
    const saved = localStorage.getItem("megaclick-language");

    if (saved && supportedLanguages.includes(saved as SupportedLanguage)) {
      setLanguage(saved as SupportedLanguage);
      return;
    }

    const browserLanguage = navigator.language.split("-")[0].toLowerCase();
    const nextLanguage = supportedLanguages.includes(browserLanguage as SupportedLanguage)
      ? browserLanguage
      : "en";

    setLanguage(nextLanguage as SupportedLanguage);
    localStorage.setItem("megaclick-language", nextLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "he" || language === "ar" ? "rtl" : "ltr";
  }, [language]);

  function changeLanguage(
    lang: SupportedLanguage
  ) {

    setLanguage(lang);

    localStorage.setItem(
      "megaclick-language",
      lang
    );

  }

  return (

    <LanguageContext.Provider

      value={{
        language,
        changeLanguage
      }}

    >

      {children}

    </LanguageContext.Provider>

  );

}

export function useLanguage() {

  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;

}
