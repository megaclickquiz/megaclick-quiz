import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import { supportedLanguages } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Completing sign in | MegaClick",
  robots: { index: false, follow: false },
};

export default async function AuthCallbackPage(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  return <AuthPanel language={params.lang} mode="callback" />;
}
