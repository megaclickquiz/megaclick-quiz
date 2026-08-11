"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import type { SupportedLanguage } from "@/lib/privacyConsent";

import {
  getDirection,
  localizedPath,
  isSupportedLanguage,
} from "@/lib/i18n";

type LanguageContextValue = {
  language: SupportedLanguage;
  changeLanguage: (
    language: SupportedLanguage
  ) => void;
};

type Props = {
  children: ReactNode;
  initialLanguage: SupportedLanguage;
};

const LanguageContext =
  createContext<LanguageContextValue | null>(
    null
  );

export function LanguageProvider({
  children,
  initialLanguage,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const [language, setLanguage] =
    useState<SupportedLanguage>(
      initialLanguage
    );

  /*
   * The URL is the source of truth.
   */
  useEffect(() => {
    const firstSegment =
      pathname
        .split("/")
        .filter(Boolean)[0];

    if (
      firstSegment &&
      isSupportedLanguage(firstSegment)
    ) {
      const nextLanguage =
        firstSegment as SupportedLanguage;

      setLanguage(nextLanguage);

      /*
       * Keep the user's preference as a
       * convenience for future visits.
       */
      localStorage.setItem(
        "megaclick-language",
        nextLanguage
      );

      document.cookie =
        `megaclick-language=${nextLanguage}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;

      document.documentElement.lang =
        nextLanguage;

      document.documentElement.dir =
        getDirection(nextLanguage);
    }
  }, [pathname]);

  function changeLanguage(
    nextLanguage: SupportedLanguage
  ) {
    if (
      nextLanguage === language
    ) {
      return;
    }

    const nextPath =
      localizedPath(
        nextLanguage,
        pathname || "/"
      );

    setLanguage(nextLanguage);

    localStorage.setItem(
      "megaclick-language",
      nextLanguage
    );

    document.cookie =
      `megaclick-language=${nextLanguage}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;

    document.documentElement.lang =
      nextLanguage;

    document.documentElement.dir =
      getDirection(nextLanguage);

    router.push(nextPath);
  }

  const value =
    useMemo<LanguageContextValue>(
      () => ({
        language,
        changeLanguage,
      }),
      [language]
    );

  return (
    <LanguageContext.Provider
      value={value}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context =
    useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
