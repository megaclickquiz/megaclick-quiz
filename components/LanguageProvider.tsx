"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { SupportedLanguage } from "@/lib/privacyConsent";

const supportedLanguages: SupportedLanguage[] = [
  "he","en","es","fr","de","ar","zh","ja","ko","pt","it",
  "ru","hi","tr","nl","pl","sv","da","no","th",
];

type LanguageContextValue = {
  language: SupportedLanguage;
  changeLanguage: (language: string) => void;
};

const LanguageContext =
  createContext<LanguageContextValue | null>(null);

function normalizeLanguage(value: string | null | undefined): SupportedLanguage {
  const base = value?.split("-")[0].toLowerCase();
  return supportedLanguages.includes(base as SupportedLanguage)
    ? (base as SupportedLanguage)
    : "en";
}

function applyDocumentLanguage(language: SupportedLanguage) {
  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "he" || language === "ar" ? "rtl" : "ltr";
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] =
    useState<SupportedLanguage>("en");

  useEffect(() => {
    const saved = localStorage.getItem("megaclick-language");
    const nextLanguage = normalizeLanguage(
      saved || navigator.language
    );

    setLanguage(nextLanguage);
    applyDocumentLanguage(nextLanguage);
    localStorage.setItem(
      "megaclick-language",
      nextLanguage
    );
  }, []);

  function changeLanguage(value: string) {
    const nextLanguage = normalizeLanguage(value);

    setLanguage(nextLanguage);
    applyDocumentLanguage(nextLanguage);
    localStorage.setItem(
      "megaclick-language",
      nextLanguage
    );
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
