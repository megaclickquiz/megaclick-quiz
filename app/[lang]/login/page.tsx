import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import { supportedLanguages } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Sign in | MegaClick",
  description: "Sign in to your MegaClick account.",
  robots: { index: false, follow: false },
};

export default function LoginPage({ params }: { params: { lang: string } }) {
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  return <AuthPanel language={params.lang} mode="login" />;
}
