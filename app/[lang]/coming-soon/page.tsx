import type { Metadata } from "next";
import ComingSoon from "@/components/coming-soon/ComingSoon";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { translations } from "@/lib/translations";
import { localizedMetadata } from "@/lib/metadata";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  const language = params.lang as SupportedLanguage;
  if (!supportedLanguages.includes(language)) return {};
  const current = translations[language].comingSoon;
  return localizedMetadata(
    language,
    "/coming-soon",
    `${current.title1} ${current.highlight}`,
    current.description
  );
}

export default function Page() {
  return <ComingSoon />;
}
