import { notFound } from "next/navigation";
import { supportedLanguages } from "@/lib/languages";
import { requireAuthenticatedUser } from "@/lib/supabase/guards";

export default async function ProtectedLibraryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  await requireAuthenticatedUser(params.lang);
  return children;
}
