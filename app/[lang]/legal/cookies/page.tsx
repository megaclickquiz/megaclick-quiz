import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocumentPage from "@/components/LegalDocumentPage";
import { legalDocuments } from "@/lib/legal/content";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { localizedMetadata } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import { graphForPage } from "@/lib/structuredData";

export async function generateMetadata(
  props: {
    params: Promise<{ lang: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) return {};
  const language = params.lang as SupportedLanguage;
  const document = legalDocuments[language].cookies;
  return localizedMetadata(
    language,
    "/legal/cookies",
    document.title,
    document.intro
  );
}

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) {
    notFound();
  }

  const language = params.lang as SupportedLanguage;
  const document = legalDocuments[language].cookies;

  const structuredData = graphForPage({
    language,
    path: "/legal/cookies",
    name: document.title,
    description: document.intro,
    breadcrumbItems: [
      { name: "MegaClick", path: "" },
      { name: document.title, path: "/legal/cookies" },
    ],
  });

  return (
    <>
      <JsonLd data={structuredData} />
      <LegalDocumentPage kind="cookies" />
    </>
  );
}
