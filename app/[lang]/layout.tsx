import type {
  Metadata,
} from "next";

import { notFound } from "next/navigation";

import {
  AnalyticsLoader,
} from "@/components/AnalyticsLoader";

import ConsentGate from "@/components/ConsentGate";

import {
  LanguageProvider,
} from "@/components/LanguageProvider";

import {
  getDirection,
  isSupportedLanguage,
  SUPPORTED_LANGUAGES,
} from "@/lib/i18n";

import type {
  SupportedLanguage,
} from "@/lib/privacyConsent";

import "./../globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

type Props = {
  children: React.ReactNode;
  params: {
    lang: string;
  };
};

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map(
    (lang) => ({
      lang,
    })
  );
}

export async function generateMetadata({
  params,
}: {
  params: {
    lang: string;
  };
}): Promise<Metadata> {
  if (
    !isSupportedLanguage(params.lang)
  ) {
    return {};
  }

  const language =
    params.lang as SupportedLanguage;

  const url =
    `${SITE_URL}/${language}`;

  return {
    metadataBase: new URL(
      SITE_URL
    ),

    alternates: {
      canonical: url,

      languages:
        Object.fromEntries(
          SUPPORTED_LANGUAGES.map(
            (lang) => [
              lang,
              `${SITE_URL}/${lang}`,
            ]
          )
        ),
    },

    openGraph: {
      type: "website",
      url,
      siteName: "MegaClick",
      locale: language,
      title:
        "MegaClick — Interactive Games & Experiences",
      description:
        "Create interactive games and experiences with AI, QR codes and IVR.",
    },

    twitter: {
      card: "summary_large_image",
      title:
        "MegaClick — Interactive Games & Experiences",
      description:
        "Create interactive games and experiences with AI, QR codes and IVR.",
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

export default function LocaleLayout({
  children,
  params,
}: Props) {
  if (
    !isSupportedLanguage(params.lang)
  ) {
    notFound();
  }

  const language =
    params.lang as SupportedLanguage;

  const direction =
    getDirection(language);

  return (
    <div
      lang={language}
      dir={direction}
      data-language={language}
    >
      <LanguageProvider
        initialLanguage={language}
      >
        <ConsentGate>
          <AnalyticsLoader />

          {children}
        </ConsentGate>
      </LanguageProvider>
    </div>
  );
}
