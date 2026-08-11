import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnalyticsLoader } from "@/components/AnalyticsLoader";
import ConsentGate from "@/components/ConsentGate";
import { LanguageProvider } from "@/components/LanguageProvider";

import {
  getDirection,
  isSupportedLanguage,
  SUPPORTED_LANGUAGES,
} from "@/lib/i18n";

import type { SupportedLanguage } from "@/lib/privacyConsent";
import { buildLocalizedMetadata } from "@/lib/seo";


type Props = {
  children: React.ReactNode;
  params: {
    lang: string;
  };
};

export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map((lang) => ({
    lang,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    lang: string;
  };
}): Promise<Metadata> {
  if (!isSupportedLanguage(params.lang)) {
    return {};
  }

  return buildLocalizedMetadata(
    params.lang as SupportedLanguage,
    "/"
  );
}

export default function LocaleLayout({
  children,
  params,
}: Props) {
  if (!isSupportedLanguage(params.lang)) {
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
