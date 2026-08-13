import type { Metadata } from "next";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { seo } from "@/lib/seo";
import {
  allLanguageUrls,
  DEFAULT_LANGUAGE,
  LANGUAGE_OPEN_GRAPH_LOCALES,
  localizedUrl,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

/**
 * Metadata shared by all localized routes.
 *
 * Every language version is self-canonical and explicitly points to all of
 * its language alternatives. This is the HTML-based hreflang implementation
 * recommended by Google for multilingual sites.
 */
export function localizedAlternates(
  language: SupportedLanguage,
  path: string
) {
  return {
    canonical: localizedUrl(language, path),
    languages: {
      ...allLanguageUrls(path),
      "x-default": localizedUrl(DEFAULT_LANGUAGE, path),
    },
  };
}

export function localizedMetadata(
  language: SupportedLanguage,
  path: string,
  title: string,
  description: string,
  keywords?: string
): Metadata {
  const url = localizedUrl(language, path);
  const locale = LANGUAGE_OPEN_GRAPH_LOCALES[language];

  return {
    // `absolute` prevents the root layout's title template from producing
    // duplicate branding such as "... | MegaClick" on every localized page.
    title: { absolute: title },
    description,
    ...(keywords
      ? { keywords: keywords.split(",").map((value) => value.trim()).filter(Boolean) }
      : {}),
    alternates: localizedAlternates(language, path),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale,
      images: [
        {
          url: `${SITE_URL}/images/megaclick-logo.png`,
          width: 512,
          height: 512,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/megaclick-logo.png`],
    },
  };
}

export function localizedHomeMetadata(language: SupportedLanguage): Metadata {
  const current = seo[language];
  return localizedMetadata(
    language,
    "",
    current.title,
    current.description,
    current.keywords
  );
}
