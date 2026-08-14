import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ComingSoon from "@/components/coming-soon/ComingSoon";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { translations } from "@/lib/translations";
import { localizedMetadata } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import { graphForPage } from "@/lib/structuredData";
import { seo } from "@/lib/seo";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) return {};
  const language = params.lang as SupportedLanguage;
  const current = translations[language].comingSoon;
  return localizedMetadata(
    language,
    "/coming-soon",
    `${current.title1} ${current.highlight}`,
    current.description,
    seo[language].keywords.split(",").map((value) => value.trim()).filter(Boolean)
  );
}

export default function Page({ params }: { params: { lang: string } }) {
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) {
    notFound();
  }
  const language = params.lang as SupportedLanguage;
  const current = translations[language].comingSoon;
  const name = `${current.title1} ${current.highlight}`;

  const structuredData = graphForPage({
    language,
    path: "/coming-soon",
    name,
    description: current.description,
    breadcrumbItems: [
      { name: "MegaClick", path: "" },
      { name, path: "/coming-soon" },
    ],
  });

  return (
    <>
      <JsonLd data={structuredData} />
      <ComingSoon />
    </>
  );
}
