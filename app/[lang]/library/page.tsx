import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizLibrary from "@/components/QuizLibrary";
import { supportedLanguages } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Quiz Library | MegaClick Quiz",
  description: "Manage your quizzes in MegaClick Quiz.",
  robots: { index: false, follow: false },
};

export default function LibraryPage({ params }: { params: { lang: string } }) {
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  return <QuizLibrary language={params.lang} />;
}
