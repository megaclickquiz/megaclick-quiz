import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import { supportedLanguages } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Choose a new password | MegaClick",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage({ params }: { params: { lang: string } }) {
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  return <AuthPanel language={params.lang} mode="reset" />;
}
