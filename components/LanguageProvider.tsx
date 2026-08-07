"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const LanguageContext: any =
  createContext(null);

const supportedLanguages = [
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
  children: React.ReactNode;
}) {

  const [language, setLanguage] =
    useState("en");

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "megaclick-language"
      );

    if (saved) {

      setLanguage(saved);

      return;

    }

    const browserLanguage =
      navigator.language
        .split("-")[0]
        .toLowerCase();

    if (
      supportedLanguages.includes(
        browserLanguage
      )
    ) {

      setLanguage(browserLanguage);

      localStorage.setItem(
        "megaclick-language",
        browserLanguage
      );

    } else {

      setLanguage("en");

      localStorage.setItem(
        "megaclick-language",
        "en"
      );

    }

  }, []);

  function changeLanguage(
    lang: string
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

  return useContext(
    LanguageContext
  );

}
