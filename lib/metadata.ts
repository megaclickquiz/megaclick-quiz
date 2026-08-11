import type { Metadata } from "next";
import { supportedLanguages } from "@/lib/languages";
import { seo } from "@/lib/seo";
import type { SupportedLanguage } from "@/lib/privacyConsent";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export function localizedAlternates(
  language: SupportedLanguage,
  path: string
) {
  return {
    canonical: `${SITE_URL}/${language}${path}`,
    languages: Object.fromEntries(
      [
        ...supportedLanguages.map((code) => [
          code,
          `${SITE_URL}/${code}${path}`,
        ]),
        ["x-default", `${SITE_URL}/en${path}`],
      ]
    ),
  };
}

export function localizedMetadata(
  language: SupportedLanguage,
  path: string,
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    alternates: localizedAlternates(language, path),
    openGraph: {
      type: "website",
      siteName: "MegaClick",
      title,
      description,
      url: `${SITE_URL}/${language}${path}`,
      locale: language,
      images: [
        {
          url: `${SITE_URL}/images/megaclick-logo.png`,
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
      images: [`${SITE_URL}/images/megaclick-logo.png`],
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
      current.description
    ),
    keywords: current.keywords.split(", ").filter(Boolean),
  };
}
