import type { Metadata } from "next";
import { buildLocalizedMetadata } from "@/lib/seo";
import { isSupportedLanguage } from "@/lib/i18n";
import type { SupportedLanguage } from "@/lib/privacyConsent";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  if (!isSupportedLanguage(params.lang)) return {};
  return buildLocalizedMetadata(params.lang as SupportedLanguage, "/legal/cookies");
}

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
