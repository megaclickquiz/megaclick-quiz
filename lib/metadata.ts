import type { Metadata } from "next";
import { supportedLanguages } from "@/lib/languages";
import { seo } from "@/lib/seo";
import type { SupportedLanguage } from "@/lib/privacyConsent";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

const OG_LOCALES: Record<SupportedLanguage, string> = {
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
  no: "nb_NO",
  th: "th_TH",
};

function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function localizedAlternates(
  language: SupportedLanguage,
  path: string
) {
  return {
    canonical: absoluteUrl(`/${language}${path}`),
    languages: Object.fromEntries(
      [
        ...supportedLanguages.map((code) => [
          code,
          absoluteUrl(`/${code}${path}`),
        ]),
        ["x-default", absoluteUrl(`/en${path}`)],
      ]
    ),
  };
}

export function localizedMetadata(
  language: SupportedLanguage,
  path: string,
  title: string,
  description: string,
  keywords?: string[]
): Metadata {
  const url = absoluteUrl(`/${language}${path}`);

  return {
    title: {
      absolute: title,
    },
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: localizedAlternates(language, path),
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
    openGraph: {
      type: "website",
      siteName: "MegaClick",
      title,
      description,
      url,
      locale: OG_LOCALES[language],
      alternateLocale: supportedLanguages
        .filter((code) => code !== language)
        .map((code) => OG_LOCALES[code]),
      images: [
        {
          url: absoluteUrl("/images/megaclick-logo.png"),
          width: 512,
          height: 512,
          alt: "MegaClick",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/images/megaclick-logo.png")],
    },
  };
}

export function localizedHomeMetadata(language: SupportedLanguage): Metadata {
  const current = seo[language];

  return {
    ...localizedMetadata(
      language,
      "",
      current.title,
      current.description,
      current.keywords.split(",").map((value) => value.trim()).filter(Boolean)
    ),
    applicationName: "MegaClick",
    category: "technology",
    authors: [{ name: "MegaClick" }],
    creator: "MegaClick",
    publisher: "MegaClick",
  };
}
