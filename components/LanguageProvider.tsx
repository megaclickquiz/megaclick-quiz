"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import type { SupportedLanguage } from "@/lib/privacyConsent";
import { supportedLanguages, rtlLanguages } from "@/lib/languages";

export type { SupportedLanguage } from "@/lib/privacyConsent";

export { supportedLanguages };

function languageFromPath(pathname: string): SupportedLanguage | null {
  const first = pathname.split("/").filter(Boolean)[0];
  return supportedLanguages.includes(first as SupportedLanguage)
    ? (first as SupportedLanguage)
    : null;
}

type LanguageContextValue = {
  language: SupportedLanguage;
  changeLanguage: (lang: SupportedLanguage) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLanguage = "en",
}: {
  children: ReactNode;
  initialLanguage?: SupportedLanguage;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [language, setLanguage] = useState<SupportedLanguage>(() =>
    languageFromPath(pathname || "") ?? initialLanguage
  );

  useEffect(() => {
    const fromPath = languageFromPath(pathname || "");
    if (fromPath) {
      setLanguage(fromPath);
      localStorage.setItem("megaclick-language", fromPath);
      document.cookie = `megaclick-language=${fromPath}; Path=/; Max-Age=31536000; SameSite=Lax`;
      return;
    }

    const saved = localStorage.getItem("megaclick-language");
    if (saved && supportedLanguages.includes(saved as SupportedLanguage)) {
      setLanguage(saved as SupportedLanguage);
    }
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtlLanguages.includes(language) ? "rtl" : "ltr";
  }, [language]);

  function changeLanguage(lang: SupportedLanguage) {
    if (lang === language) return;

    const currentPath = pathname || "/";
    const segments = currentPath.split("/").filter(Boolean);
    const hasLanguagePrefix = segments.length > 0 && supportedLanguages.includes(segments[0] as SupportedLanguage);

    const rest = hasLanguagePrefix ? segments.slice(1) : segments;
    const nextPath = `/${lang}${rest.length ? `/${rest.join("/")}` : ""}`;
    const search = typeof window !== "undefined" ? window.location.search : "";

    setLanguage(lang);
    localStorage.setItem("megaclick-language", lang);
    document.cookie = `megaclick-language=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.push(`${nextPath}${search}`);
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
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
