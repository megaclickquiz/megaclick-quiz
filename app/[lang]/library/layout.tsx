import { notFound } from "next/navigation";
import { supportedLanguages } from "@/lib/languages";
import { requireAuthenticatedUser } from "@/lib/supabase/guards";

export default async function ProtectedLibraryLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
  }
) {
  const params = await props.params;

  const {
    children
  } = props;

  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  await requireAuthenticatedUser(params.lang);
  return children;
}
