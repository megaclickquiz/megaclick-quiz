import type { Metadata } from "next";

import { legalDocuments, type LegalDocumentKind } from "@/lib/legal/content";
import { isSupportedLanguage, SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import type { SupportedLanguage } from "@/lib/privacyConsent";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export type LocalizedRoute =
  | "/"
  | "/demo"
  | "/coming-soon"
  | "/legal/terms"
  | "/legal/privacy"
  | "/legal/cookies";

function clean(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function routeTitle(
  language: SupportedLanguage,
  route: LocalizedRoute
) {
  const t = translations[language] ?? translations.en;

  if (route === "/") {
    return clean(
      `${t.hero.titlePart1} ${t.hero.titleHighlight}`
    );
  }

  if (route === "/demo") {
    return clean(
      `${t.demoComingSoon.title1} ${t.demoComingSoon.highlight}`
    );
  }

  if (route === "/coming-soon") {
    return clean(
      `${t.comingSoon.title1} ${t.comingSoon.highlight}`
    );
  }

  const kind = route.split("/").pop() as LegalDocumentKind;
  return legalDocuments[language]?.[kind]?.title ?? legalDocuments.en[kind].title;
}

function routeDescription(
  language: SupportedLanguage,
  route: LocalizedRoute
) {
  const t = translations[language] ?? translations.en;

  if (route === "/") {
    return clean(t.hero.subtitle);
  }

  if (route === "/demo") {
    return clean(t.demoComingSoon.description);
  }

  if (route === "/coming-soon") {
    return clean(t.comingSoon.description);
  }

  const kind = route.split("/").pop() as LegalDocumentKind;
  return (
    legalDocuments[language]?.[kind]?.intro ??
    legalDocuments.en[kind].intro
  );
}

export function localizedUrl(
  language: SupportedLanguage,
  route: LocalizedRoute
) {
  return route === "/"
    ? `${SITE_URL}/${language}`
    : `${SITE_URL}/${language}${route}`;
}

export function localizedAlternates(route: LocalizedRoute) {
  return {
    canonical: localizedUrl("en", route),
    languages: {
      ...Object.fromEntries(
        SUPPORTED_LANGUAGES.map((language) => [
          language,
          localizedUrl(language, route),
        ])
      ),
      "x-default": localizedUrl("en", route),
    },
  };
}

export function buildLocalizedMetadata(
  language: SupportedLanguage,
  route: LocalizedRoute
): Metadata {
  if (!isSupportedLanguage(language)) return {};

  const url = localizedUrl(language, route);
  const title = routeTitle(language, route);
  const description = routeDescription(language, route);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          SUPPORTED_LANGUAGES.map((item) => [
            item,
            localizedUrl(item, route),
          ])
        ),
        "x-default": localizedUrl("en", route),
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "MegaClick",
      locale: language,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
