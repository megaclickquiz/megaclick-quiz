import type { SupportedLanguage } from "@/lib/privacyConsent";
import { languages } from "@/lib/translations";

export const DEFAULT_LANGUAGE: SupportedLanguage = "en";

export const SUPPORTED_LANGUAGES =
  languages.map(
    (language) =>
      language.code as SupportedLanguage
  );

export function isSupportedLanguage(
  value: string
): value is SupportedLanguage {
  return SUPPORTED_LANGUAGES.includes(
    value as SupportedLanguage
  );
}

export function getDirection(
  language: SupportedLanguage
): "rtl" | "ltr" {
  return language === "he" ||
    language === "ar"
    ? "rtl"
    : "ltr";
}

export function getLanguageFromPathname(
  pathname: string
): SupportedLanguage | null {
  const firstSegment =
    pathname.split("/").filter(Boolean)[0];

  if (!firstSegment) {
    return null;
  }

  return isSupportedLanguage(firstSegment)
    ? firstSegment
    : null;
}

export function removeLanguagePrefix(
  pathname: string
): string {
  const language =
    getLanguageFromPathname(pathname);

  if (!language) {
    return pathname || "/";
  }

  const withoutPrefix =
    pathname.slice(language.length + 1);

  return withoutPrefix || "/";
}

export function localizedPath(
  language: SupportedLanguage,
  pathname: string = "/"
): string {
  const cleanPath =
    pathname.startsWith("/")
      ? pathname
      : `/${pathname}`;

  const currentLanguage =
    getLanguageFromPathname(cleanPath);

  const pathWithoutLanguage =
    currentLanguage
      ? removeLanguagePrefix(cleanPath)
      : cleanPath;

  return pathWithoutLanguage === "/"
    ? `/${language}`
    : `/${language}${pathWithoutLanguage}`;
}
