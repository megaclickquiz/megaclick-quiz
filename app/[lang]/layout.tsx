import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LanguageProvider } from "@/components/LanguageProvider";
import { supportedLanguages } from "@/lib/languages";
import ConsentGate from "@/components/ConsentGate";
import AnalyticsLoader from "@/components/AnalyticsLoader";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { localizedHomeMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const lang = params.lang as SupportedLanguage;
  if (!supportedLanguages.includes(lang)) return {};
  return localizedHomeMetadata(lang);
}

export default function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) {
    notFound();
  }

  const language = params.lang as SupportedLanguage;

  return (
    <LanguageProvider initialLanguage={language}>
      <ConsentGate>
        <AnalyticsLoader />
        {children}
      </ConsentGate>
    </LanguageProvider>
  );
}
