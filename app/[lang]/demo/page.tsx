import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { translations } from "@/lib/translations";
import { localizedMetadata } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import { graphForPage } from "@/lib/structuredData";
import { seo } from "@/lib/seo";
import DemoPageClient from "./DemoPageClient";

export async function generateMetadata(
  props: {
    params: Promise<{ lang: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) return {};
  const language = params.lang as SupportedLanguage;
  const current = translations[language].demoComingSoon;
  return localizedMetadata(
    language,
    "/demo",
    `${current.title1} ${current.highlight}`,
    current.description,
    seo[language].keywords.split(",").map((value) => value.trim()).filter(Boolean)
  );
}

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) {
    notFound();
  }
  const language = params.lang as SupportedLanguage;
  const current = translations[language].demoComingSoon;
  const name = `${current.title1} ${current.highlight}`;

  const structuredData = graphForPage({
    language,
    path: "/demo",
    name,
    description: current.description,
    breadcrumbItems: [
      { name: "MegaClick", path: "" },
      { name, path: "/demo" },
    ],
  });

  return (
    <>
      <JsonLd data={structuredData} />
      <DemoPageClient />
    </>
  );
}
