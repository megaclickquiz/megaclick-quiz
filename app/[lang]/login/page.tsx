import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import { supportedLanguages } from "@/lib/languages";
import { redirectAuthenticatedUser } from "@/lib/supabase/guards";

export const metadata: Metadata = {
  title: "Sign in | MegaClick",
  description: "Sign in to your MegaClick account.",
  robots: { index: false, follow: false },
};

export default async function LoginPage(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  await redirectAuthenticatedUser(params.lang);

  return <AuthPanel language={params.lang} mode="login" />;
}
