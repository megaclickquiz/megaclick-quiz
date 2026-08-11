import type { Metadata } from "next";
import LegalDocumentPage from "@/components/LegalDocumentPage";
import { legalDocuments } from "@/lib/legal/content";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { localizedMetadata } from "@/lib/metadata";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  const language = params.lang as SupportedLanguage;
  if (!supportedLanguages.includes(language)) return {};
  const document = legalDocuments[language].cookies;
  return localizedMetadata(
    language,
    "/legal/cookies",
    document.title,
    document.intro
  );
}

export default function Page() {
  return <LegalDocumentPage kind="cookies" />;
}
