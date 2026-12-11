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

const PAGE_SIZE = 24;
const QUIZ_FIELDS = "id,title,description,status,created_at,updated_at,owner_id,deleted_at";

type QuizRow = {
  id: string;
  title: string;
  description: string;
  status: "draft" | "published" | "archived";
  created_at: string;
  updated_at: string;
  owner_id: string;
  deleted_at: string | null;
  shared_permission?: "viewer" | "editor";
};

function isMissingTable(error: { code?: string } | null) {
  return error?.code === "42P01" || error?.code === "PGRST205";
}

export default async function LibraryPage(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  if (!supportedLanguages.includes(lang as (typeof supportedLanguages)[number])) notFound();

  const claims = await requireAuthenticatedUser(lang);
  const supabase = await createSupabaseServerClient();
  const userId = claims.sub as string;

  const [ownedResult, sharesResult, trashResult] = await Promise.all([
    supabase.from("quizzes")
      .select(QUIZ_FIELDS, { count: "exact" })
      .eq("owner_id", userId)
      .is("deleted_at", null)
      .order("updated_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(PAGE_SIZE + 1),
    supabase.from("quiz_shares")
      .select("id,quiz_id,permission,created_at", { count: "exact" })
      .eq("shared_with", userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(PAGE_SIZE + 1),
    supabase.from("quizzes")
      .select(QUIZ_FIELDS, { count: "exact" })
      .eq("owner_id", userId)
      .not("deleted_at", "is", null)
      .order("deleted_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(PAGE_SIZE + 1),
  ]);

  const shareRows = sharesResult.data ?? [];
  let shared: QuizRow[] = [];
  let sharedResultError: { code?: string } | null = null;

  if (shareRows.length) {
    const { data, error } = await supabase.from("quizzes")
      .select(QUIZ_FIELDS)
      .in("id", shareRows.slice(0, PAGE_SIZE).map((share) => share.quiz_id))
      .is("deleted_at", null);
    sharedResultError = error;
    const permissions = new Map(shareRows.map((share) => [share.quiz_id, share.permission]));
    shared = ((data ?? []) as QuizRow[]).map((quiz) => ({
      ...quiz,
      shared_permission: permissions.get(quiz.id) as "viewer" | "editor" | undefined,
    }));
  }

  const errors = [ownedResult.error, sharesResult.error, trashResult.error, sharedResultError];
  const setupRequired = errors.some((error) => isMissingTable(error));
  const initialError = !setupRequired && errors.some(Boolean);

  return (
    <QuizLibrary
      language={lang}
      initialOwned={((ownedResult.data ?? []).slice(0, PAGE_SIZE)) as QuizRow[]}
      initialShared={shared}
      initialTrash={((trashResult.data ?? []).slice(0, PAGE_SIZE)) as QuizRow[]}
      initialHasMore={{
        owned: (ownedResult.data?.length ?? 0) > PAGE_SIZE,
        shared: shareRows.length > PAGE_SIZE,
        trash: (trashResult.data?.length ?? 0) > PAGE_SIZE,
      }}
      initialSharedOffset={Math.min(shareRows.length, PAGE_SIZE)}
      initialCounts={{ owned: ownedResult.count ?? ownedResult.data?.length ?? 0, shared: sharesResult.count ?? shareRows.length, trash: trashResult.count ?? trashResult.data?.length ?? 0 }}
      setupRequired={setupRequired}
      initialError={initialError}
    />
  );
}
