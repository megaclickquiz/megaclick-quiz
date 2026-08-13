import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";

export const SITE_NAME = "MegaClick";
export const DEFAULT_LANGUAGE: SupportedLanguage = "en";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://megaclick-quiz.vercel.app"
).replace(/\/+$/, "");

export const LANGUAGE_OPEN_GRAPH_LOCALES: Record<SupportedLanguage, string> = {
  he: "he_IL",
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  ar: "ar",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR",
  pt: "pt_PT",
  it: "it_IT",
  ru: "ru_RU",
  hi: "hi_IN",
  tr: "tr_TR",
  nl: "nl_NL",
  pl: "pl_PL",
  sv: "sv_SE",
  da: "da_DK",
  no: "no_NO",
  th: "th_TH",
};

export function localizedPath(
  language: SupportedLanguage,
  path = ""
): string {
  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  return `/${language}${normalizedPath}`;
}

export function localizedUrl(
  language: SupportedLanguage,
  path = ""
): string {
  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  return `${SITE_URL}/${language}${normalizedPath}`;
}

export function allLanguageUrls(path = "") {
  return Object.fromEntries(
    supportedLanguages.map((language) => [
      language,
      localizedUrl(language, path),
    ])
  );
}
