import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supportedLanguages } from "@/lib/languages";
import { requireAuthenticatedUser } from "@/lib/supabase/guards";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import QuizLibrary from "@/components/library/QuizLibrary";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Quiz Library | MegaClick",
  robots: { index: false, follow: false },
};

export default async function LibraryPage(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  if (!supportedLanguages.includes(lang as (typeof supportedLanguages)[number])) notFound();

  const claims = await requireAuthenticatedUser(lang);
  const supabase = await createSupabaseServerClient();
  const userId = claims.sub as string;

  const [ownedResult, sharesResult] = await Promise.all([
    supabase.from("quizzes")
      .select("id,title,description,status,content,created_at,updated_at,owner_id")
      .eq("owner_id", userId)
      .is("deleted_at", null)
      .order("updated_at", { ascending: false })
      .limit(24),
    supabase.from("quiz_shares")
      .select("quiz_id,permission")
      .eq("shared_with", userId)
      .limit(100),
  ]);

  const owned = ownedResult.data ?? [];
  let shared: Array<Record<string, unknown>> = [];
  if (sharesResult.data?.length) {
    const ids = sharesResult.data.map((share) => share.quiz_id);
    const sharedResult = await supabase.from("quizzes")
      .select("id,title,description,status,created_at,updated_at,owner_id")
      .in("id", ids)
      .is("deleted_at", null)
      .limit(100);
    const permissionById = new Map(sharesResult.data.map((share) => [share.quiz_id, share.permission]));
    shared = (sharedResult.data ?? []).map((quiz) => ({
      ...quiz,
      shared_permission: permissionById.get(quiz.id) ?? "viewer",
    }));
  }

  const setupError = ownedResult.error?.code === "42P01" || sharesResult.error?.code === "42P01";
  return (
    <QuizLibrary
      language={lang}
      initialOwned={owned}
      initialShared={shared}
      setupRequired={Boolean(setupError)}
    />
  );
}
